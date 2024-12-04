const archiver = require('archiver');

function createZipArchive(filesObject, outputStream) {
    return new Promise((resolve, reject) => {
        const archive = archiver('zip', {
            zlib: { level: 9 } // Sets the compression level.
        });

        outputStream.on('close', function() {
            resolve();
        });

        archive.on('warning', function(err) {
            if (err.code === 'ENOENT') {
                console.warn(err);
            } else {
                reject(err);
            }
        });

        archive.on('error', function(err) {
            reject(err);
        });

        archive.pipe(outputStream);

        // Append files
        for (const [filename, content] of Object.entries(filesObject)) {
            archive.append(content, { name: filename });
        }

        archive.finalize();
    });
}

module.exports = { createZipArchive };
