export function createFloatingImages(images) {

    const container = document.getElementById("floating-container");

    if (!container || !images.length) return;

    container.innerHTML = "";

    const particles = [];

    const TOTAL = 35;

    for (let i = 0; i < TOTAL; i++) {

        const img = document.createElement("img");

        img.src = images[
            Math.floor(Math.random() * images.length)
        ];

        img.className = "floating-item";

        container.appendChild(img);

        const particle = {

            element: img,

            reset(initial = true) {

                this.x = Math.random() * window.innerWidth;

                this.y = initial
                    ? Math.random() * window.innerHeight
                    : -120;

                this.size = 35 + Math.random() * 90;

                this.speed = 0.3 + Math.random() * 1.2;

                this.swing = Math.random() * 2;

                this.swingSpeed = 0.003 + Math.random() * 0.006;

                this.rotation = Math.random() * 360;

                this.rotationSpeed =
                    -0.15 + Math.random() * 0.3;

                const isPhoto =
                this.element.src.includes("photo");

                this.opacity = isPhoto
                    ? 0.18 + Math.random() * 0.15
                    : 0.30 + Math.random() * 0.35;

                this.element.style.width =
                    `${this.size}px`;

                this.element.style.opacity =
                    this.opacity;

            }

        };

        particle.reset();

        particles.push(particle);

    }

    function animate() {

        particles.forEach(p => {

            p.y += p.speed;

            p.rotation += p.rotationSpeed;

            p.x += Math.sin(
                performance.now() * p.swingSpeed
            ) * p.swing;

            if (p.y > window.innerHeight + 120) {

                p.reset(false);

            }

            p.element.style.transform = `

                translate(${p.x}px, ${p.y}px)

                rotate(${p.rotation}deg)

            `;

        });

        requestAnimationFrame(animate);

    }

    animate();

    window.addEventListener("resize", () => {

        particles.forEach(p => {

            p.x = Math.random() * window.innerWidth;

        });

    });

}