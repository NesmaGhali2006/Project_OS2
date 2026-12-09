const skinCards = document.querySelectorAll(".skin-card");
const routineContent = document.getElementById("routine-content");
const routineMessage = document.getElementById("routine-message");


const products = {
    oily: {
        message: "A simple routine for oily skin.",

        morning: [
            {
                name: "CeraVe Foaming Facial Cleanser",
                category: "Cleanser",
                image: "images/foming_cleancer.png",
                description: "A gentle cleanser for normal to oily skin. Helps remove excess oil.",
                usage: "Use morning and evening. Wet your face, gently massage, then rinse.",
               },
            {
                name: "CeraVe Moisturizing Cream",
                category: "Moisturizer",
                image: "images/moisturing.png",
                description: "A moisturizer that helps support the skin barrier.",
                usage: "Apply a suitable amount after cleansing. Oily skin may prefer a lighter texture.",
               },
            {
                name: "CeraVe Invisible Dry Touch Fluid SPF 50+",
                category: "Sunscreen",
                image: "images/Sunscreen.png",
                description: "Daily sun protection with SPF 50+.",
                usage: "Apply generously before going outdoors. Reapply every two hours outdoors.",
              }
        ],

        evening: [
            {
                name: "CeraVe Foaming Facial Cleanser",
                category: "Cleanser",
                image: "images/foming_cleancer.png",
                description: "Removes dirt and excess oil.",
                usage: "Use in the evening. Gently massage onto wet skin and rinse.",
              },
            {
                name: "CeraVe Moisturizing Cream",
                category: "Moisturizer",
                image: "images/moisturing.png",
                description: "Helps keep the skin moisturized.",
                usage: "Apply after cleansing. Choose a texture that feels comfortable on your skin.",
               }
        ]
    },


    dry: {
        message: "A gentle and moisturizing routine for dry skin.",

        morning: [
            {
                name: "CeraVe Hydrating Facial Cleanser",
                category: "Cleanser",
                image: "images/hydrying_cleanser.png",
                description: "A gentle cleanser for normal to dry skin.",
                usage: "Use morning and evening. Massage gently onto wet skin, then rinse.",
              },
            {
                name: "CeraVe Moisturizing Cream",
                category: "Moisturizer",
                image: "images/moisturing.png",
                description: "A rich moisturizer for dry skin.",
                usage: "Apply after cleansing, morning and evening or as needed.",
                },
            {
                name: "CeraVe Invisible Dry Touch Fluid SPF 50+",
                category: "Sunscreen",
                image: "images/Sunscreen.png",
                description: "Daily sun protection with SPF 50+.",
                usage: "Apply before going outdoors. Reapply every two hours outdoors.",
               }
        ],

        evening: [
            {
                name: "CeraVe Hydrating Facial Cleanser",
                category: "Cleanser",
                image: "images/hydrying_cleanser.png",
                description: "Gently cleanses without leaving the skin feeling tight.",
                usage: "Use in the evening and rinse with lukewarm water.",
               },
            {
                name: "CeraVe Moisturizing Cream",
                category: "Moisturizer",
                image: "images/moisturing.png",
                description: "Helps moisturize and support the skin barrier.",
                usage: "Apply after cleansing, especially on dry areas.",
               }
        ]
    },


    combination: {
        message: "A balanced routine for combination skin.",

        morning: [
            {
                name: "CeraVe Foaming Facial Cleanser",
                category: "Cleanser",
                image: "images/foming_cleancer.png",
                usage: "Use morning and evening. Avoid scrubbing dry areas.",
                },
            {
                name: "CeraVe Moisturizing Cream",
                category: "Moisturizer",
                image: "images/moisturing.png",
                description: "A moisturizer for dry areas. A lighter texture may feel better on oily areas.",
                usage: "Apply where needed after cleansing.",
                },
            {
                name: "CeraVe Invisible Dry Touch Fluid SPF 50+",
                category: "Sunscreen",
                image: "images/Sunscreen.png",
                description: "Daily sun protection with SPF 50+.",
                usage: "Apply before going outdoors. Reapply every two hours outdoors.",
                 }
        ],

        evening: [
            {
                name: "CeraVe Foaming Facial Cleanser",
                category: "Cleanser",
                image: "images/foming_cleancer.png",
                description: "Gently removes dirt and excess oil.",
                usage: "Use in the evening and rinse gently.",
               },
            {
                name: "CeraVe Moisturizing Cream",
                category: "Moisturizer",
                image: "images/moisturing.png",
                description: "Helps keep dry areas moisturized.",
                usage: "Apply after cleansing, focusing on dry areas.",
               }
        ]
    },


    normal: {
        message: "A simple daily routine for normal skin.",

        morning: [
            {
                name: "CeraVe Hydrating Facial Cleanser",
                category: "Cleanser",
                image: "images/hydrying_cleanser.png",
                description: "A gentle cleanser for normal to dry skin.",
                usage: "Use morning and evening. Massage gently and rinse.",
               },
            {
                name: "CeraVe Moisturizing Cream",
                category: "Moisturizer",
                image: "images/moisturing.png",
                description: "Helps keep skin soft and moisturized.",
                usage: "Apply after cleansing, morning and evening or as needed.",
               },
            {
                name: "CeraVe Invisible Dry Touch Fluid SPF 50+",
                category: "Sunscreen",
                image: "images/Sunscreen.png",
                description: "Daily sun protection with SPF 50+.",
                usage: "Apply before going outdoors. Reapply every two hours outdoors.",
               }
        ],

        evening: [
            {
                name: "CeraVe Hydrating Facial Cleanser",
                category: "Cleanser",
                image: "images/hydrying_cleanser.png",
                description: "Gently cleanses the skin.",
                usage: "Use in the evening and rinse with lukewarm water.",
            },
            {
                name: "CeraVe Moisturizing Cream",
                category: "Moisturizer",
                image: "images/moisturing.png",
                description: "Helps maintain skin moisture.",
                usage: "Apply after cleansing, morning and evening or as needed.",
            }
        ]
    }
};



function createProductCard(product) {

    return `
        <div class="product-card">

            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>

            <div class="product-info">

                <span class="product-category">
                    ${product.category}
                </span>

                <h4>${product.name}</h4>

                <p>${product.description}</p>

                <div class="usage">
                    <strong>How to use:</strong>
                    <br>
                    ${product.usage}
                </div>

            </div>

        </div>
    `;
}
function showRoutine(skinType) {
    const selectedProducts = products[skinType];
    routineMessage.textContent = selectedProducts.message;
    routineContent.innerHTML = `
        <div class="routine-group">
            <h3>☀️ Morning Routine</h3>
            <div class="products-grid">
                ${selectedProducts.morning.map(createProductCard).join("")}
            </div>
        </div>


        <div class="routine-group">

            <h3>🌙 Evening Routine</h3>

            <div class="products-grid">
                ${selectedProducts.evening.map(createProductCard).join("")}
            </div>

        </div>

        <p class="footer-note">
            Tip: Introduce new products gradually and patch test first.
            If a product causes irritation, stop using it.
        </p>

    `;

    localStorage.setItem("selectedSkinType", skinType);

 
    skinCards.forEach(card => {
        card.classList.remove("active");
        if (card.dataset.skin === skinType) {
            card.classList.add("active");
        }
    });
}




skinCards.forEach(card => {
    card.addEventListener("click", function() {
        const skinType = this.dataset.skin;
        showRoutine(skinType);

    });

});


// Load Previous Selection

const savedSkinType = localStorage.getItem("selectedSkinType");

if (savedSkinType && products[savedSkinType]) {
    showRoutine(savedSkinType);
}
