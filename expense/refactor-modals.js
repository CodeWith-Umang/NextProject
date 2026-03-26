const fs = require('fs');
const path = require('path');

const uiDir = path.join(__dirname, 'components', 'ui');

function processFile(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');

    // General input replacement
    content = content.replace(/border border-slate-200 dark:border-slate-700 hover:border-[a-z]+-300 dark:hover:border-[a-z]+-600 focus:border-[a-z]+-500 focus:ring-2 focus:ring-[a-z]+-500\/20 rounded-xl ([a-zA-Z0-9\-\. ]+) bg-white\/50 dark:bg-black\/20 outline-none transition-all/g,
        "border border-border hover:border-primary/50 focus:border-primary focus:ring-4 focus:ring-primary/10 rounded-xl $1 bg-background outline-none transition-all text-foreground shadow-sm"
    );
    
    // For text-slate-700 dark:text-slate-200
    content = content.replace(/text-slate-700 dark:text-slate-200/g, "text-foreground");
    
    // For text-slate-500
    content = content.replace(/text-slate-500(?! dark)/g, "text-zinc-500");

    fs.writeFileSync(filePath, content, 'utf8');
}

fs.readdirSync(uiDir).forEach(file => {
    if (file.endsWith('Modal.tsx') || file.endsWith('Select.tsx')) {
        processFile(path.join(uiDir, file));
        console.log(`Updated ${file}`);
    }
});
