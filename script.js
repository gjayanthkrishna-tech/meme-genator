document.addEventListener('DOMContentLoaded', function() {
    const imageUpload = document.getElementById('imageUpload');
    const topText = document.getElementById('topText');
    const bottomText = document.getElementById('bottomText');
    const generateBtn = document.getElementById('generateBtn');
    const downloadBtn = document.getElementById('downloadBtn');
    const canvas = document.getElementById('memeCanvas');
    const ctx = canvas.getContext('2d');

    let image = new Image();

    imageUpload.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(event) {
                image.src = event.target.result;
                image.onload = function() {
                    // Resize canvas to fit image while maintaining aspect ratio
                    const maxWidth = 500;
                    const maxHeight = 500;
                    let { width, height } = image;
                    if (width > height) {
                        if (width > maxWidth) {
                            height = (height * maxWidth) / width;
                            width = maxWidth;
                        }
                    } else {
                        if (height > maxHeight) {
                            width = (width * maxHeight) / height;
                            height = maxHeight;
                        }
                    }
                    canvas.width = width;
                    canvas.height = height;
                    ctx.drawImage(image, 0, 0, width, height);
                };
            };
            reader.readAsDataURL(file);
        }
    });

    generateBtn.addEventListener('click', function() {
        if (!image.src) {
            alert('Please upload an image first.');
            return;
        }
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(image, 0, 0, canvas.width, canvas.height);

        // Add top text
        ctx.fillStyle = 'white';
        ctx.strokeStyle = 'black';
        ctx.lineWidth = 2;
        ctx.font = 'bold 30px Impact';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        const topTextValue = topText.value.toUpperCase();
        ctx.strokeText(topTextValue, canvas.width / 2, 10);
        ctx.fillText(topTextValue, canvas.width / 2, 10);

        // Add bottom text
        ctx.textBaseline = 'bottom';
        const bottomTextValue = bottomText.value.toUpperCase();
        ctx.strokeText(bottomTextValue, canvas.width / 2, canvas.height - 10);
        ctx.fillText(bottomTextValue, canvas.width / 2, canvas.height - 10);
    });

    downloadBtn.addEventListener('click', function() {
        const link = document.createElement('a');
        link.download = 'meme.png';
        link.href = canvas.toDataURL();
        link.click();
    });
});