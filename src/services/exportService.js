import { Alert, Platform } from 'react-native';
import * as FileSystem from 'expo-file-system';
import { getAudienceLabel, getModuleDefinition } from './recordsService';

function escapeXml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function formatCellValue(moduleId, key, value) {
  if (moduleId === 'cloudMessages' && key === 'audienceRole') {
    return getAudienceLabel(value);
  }

  return value ?? '';
}

function buildWorkbookXml(moduleTitle, columns, rows, moduleId) {
  const headerXml = columns
    .map((column) => `<Cell><Data ss:Type="String">${escapeXml(column.label)}</Data></Cell>`)
    .join('');

  const rowsXml = rows
    .map((row) => {
      const cells = columns
        .map((column) => {
          const value = formatCellValue(moduleId, column.key, row[column.key]);
          return `<Cell><Data ss:Type="String">${escapeXml(value)}</Data></Cell>`;
        })
        .join('');

      return `<Row>${cells}</Row>`;
    })
    .join('');

  return `<?xml version="1.0"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:o="urn:schemas-microsoft-com:office:office"
 xmlns:x="urn:schemas-microsoft-com:office:excel"
 xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:html="http://www.w3.org/TR/REC-html40">
 <Worksheet ss:Name="${escapeXml(moduleTitle)}">
  <Table>
   <Row>${headerXml}</Row>
   ${rowsXml}
  </Table>
 </Worksheet>
</Workbook>`;
}

function getFileName(moduleId) {
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  return `${moduleId}-${stamp}.xls`;
}

async function exportOnWeb(fileName, contents) {
  const blob = new Blob([contents], {
    type: 'application/vnd.ms-excel;charset=utf-8;',
  });
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = objectUrl;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(objectUrl);
}

async function exportOnDevice(fileName, contents) {
  const basePath = FileSystem.documentDirectory || FileSystem.cacheDirectory;

  if (!basePath) {
    throw new Error('No writable directory is available for export.');
  }

  const fileUri = `${basePath}${fileName}`;

  await FileSystem.writeAsStringAsync(fileUri, contents, {
    encoding: FileSystem.EncodingType.UTF8,
  });

  Alert.alert('Export ready', 'Your file has been saved on this device and is ready to share.');
}

export async function exportModuleEntries(moduleId, entries) {
  const moduleDefinition = getModuleDefinition(moduleId);

  if (!entries.length) {
    Alert.alert('Nothing to export', `There are no ${moduleDefinition.title.toLowerCase()} to export.`);
    return;
  }

  const fileName = getFileName(moduleId);
  const workbookXml = buildWorkbookXml(
    moduleDefinition.title,
    moduleDefinition.exportColumns,
    entries,
    moduleId
  );

  if (Platform.OS === 'web') {
    await exportOnWeb(fileName, workbookXml);
    return;
  }

  await exportOnDevice(fileName, workbookXml);
}
