var buttons = document.querySelectorAll(".project-card, .project-secondary-button");

var button_links = {
    "yt-card": "https://www.youtube.com/@Just_LavaKing",
    "resource-pack-card": "https://modrinth.com/project/1XGrRWPR",
    "gun-pack-card": "pages/gunstuff.html",
    "gun-pack-video": "https://youtu.be/7Oy4-v7WJsM?si=KAJn30qxAsFD0AAO",
    "gunpack-1.0.0": "https://github.com/Lavaking-da-coder/Lava-Projects/releases/tag/Lava-gun-stuffz",
    "gunpack-2.0.0": "https://github.com/Lavaking-da-coder/Lava-Projects/releases/tag/Lava-gun-stuffz-2.0.0",
    "gunpack-2.1.0": "https://github.com/Lavaking-da-coder/Lava-Projects/releases/tag/Lava-gun-stuffz-2.1.0",
    "BCC-Pack-Web": "pages/BCC-web.html",
    "BCC-video": "https://youtube.com/shorts/1RYaQvstf4U?si=W47pZRuW897C1mG9",
    "BCC-1.0.0": "https://github.com/Lavaking-da-coder/Lava-Projects/releases/tag/BodyCam_Crafted_1.0.0",
    "BCC-1.1.0": "https://github.com/Lavaking-da-coder/Lava-Projects/releases/tag/Bodycam_Crafted_(1.1.0)",
}

buttons.forEach((button) => {
    button.addEventListener('click', (event) => {
        event.stopPropagation();

        window.open(button_links[button.id], "_blank", "noopener,noreferrer");
    });
});

// name: _discord.lavaprojects.geararr.net
// type: TXT
// Content: dh=3ab17ce9048a83e30cf0a7117b05070a18e8d742
//
