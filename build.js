const fs = require('fs');
const path = require('path');

const inputHtmlPath = 'index.html';
const inputCssPath = 'style.css';
const inputJsPath = 'script.js';
const outputDirPath = 'dist';
const outputHtmlPath = path.join(outputDirPath, 'index.html');

async function build() {
    try {
        // Read files
        let html = await fs.promises.readFile(inputHtmlPath, 'utf8');
        const css = await fs.promises.readFile(inputCssPath, 'utf8');
        const js = await fs.promises.readFile(inputJsPath, 'utf8');

        // Inline CSS
        html = html.replace(
            '<link rel="stylesheet" href="style.css">',
            `<style>
${css}
</style>`
        );

        // Inline JS
        html = html.replace(
            '<script src="script.js"></script>',
            `<script>
${js}
</script>`
        );

        // Create dist directory if it doesn't exist
        await fs.promises.mkdir(outputDirPath, { recursive: true });

        // Write the bundled HTML file
        await fs.promises.writeFile(outputHtmlPath, html, 'utf8');

        console.log('Successfully bundled website into dist/index.html');
    } catch (error) {
        console.error('Error during build process:', error);
        process.exit(1);
    }
}

build();