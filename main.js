async function render(source) {
  return `<pre>${source}</pre>`;
}

async function exportBlock(source) {
  return { html: `<pre>${source}</pre>` };
}

function getExportRepresentations() {
  return [{ id: "raw", label: "Raw text" }];
}

export default { render, export: exportBlock, getExportRepresentations };
