export function generateMenu() {
    const content = document.getElementById('content');
    content.textContent = '';

    const section = document.createElement('section');
    section.classList.add('menu-section');

    const h1 = document.createElement('h1');
    h1.textContent = "Our Menu";

    const categories = [
        {
            title: "Starters",
            items: [
                "Bruschetta — €6",
                "Caprese Salad — €7",
                "Garlic Bread — €4"
            ]
        },
        {
            title: "Main Courses",
            items: [
                "Margherita Pizza — €10",
                "Pasta Carbonara — €12",
                "Grilled Salmon — €15"
            ]
        },
        {
            title: "Desserts",
            items: [
                "Tiramisu — €6",
                "Chocolate Lava Cake — €7",
                "Homemade Ice Cream — €5"
            ]
        },
        {
            title: "Drinks",
            items: [
                "House Wine — €4/glass",
                "Craft Beer — €5",
                "Espresso — €2"
            ]
        }
    ];

    section.appendChild(h1);

    categories.forEach(cat => {
        const catTitle = document.createElement('h2');
        catTitle.textContent = cat.title;
        const ul = document.createElement('ul');
        cat.items.forEach(item => {
            const li = document.createElement('li');
            li.textContent = item;
            ul.appendChild(li);
        });
        section.appendChild(catTitle);
        section.appendChild(ul);
    });

    content.appendChild(section);
}
