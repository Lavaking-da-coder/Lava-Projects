var buttons = document.querySelectorAll(".project-card, .project-secondary-button");

var button_links = {
    "yt-card": "https://www.youtube.com/@Just_LavaKing",
    "resouce-pack-card": "none",
    "gun-pack-card": "pages/gunstuff.html",
    "gun-pack-video": "https://youtu.be/7Oy4-v7WJsM?si=KAJn30qxAsFD0AAO",
    "gunpack-1.0.0": "https://github.com/Lavaking-da-coder/Lava-Projects/releases/tag/Lava-gun-stuffz",
    "gunpack-2.0.0": "https://github.com/Lavaking-da-coder/Lava-Projects/releases/tag/Lava-gun-stuffz-2.0.0",
    "BCC-1.0.0": "https://github.com/Lavaking-da-coder/Lava-Projects/releases/tag/BodyCam_Crafted_1.0.0"
}

buttons.forEach((button) => {
    button.addEventListener('click', (event) => {
        event.stopPropagation();

        window.open(button_links[button.id], "_blank", "noopener,noreferrer");
    });
});