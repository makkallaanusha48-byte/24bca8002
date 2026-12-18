const header = document.getElementById('header');
const title = document.getElementById('title');
const excerpt = document.getElementById('excerpt');
const profile_img = document.getElementById('profile_img');
const name = document.getElementById('name');
const date = document.getElementById('date');

const animated_bgs = document.querySelectorAll('.animated-bg');
const animated_bg_texts = document.querySelectorAll('.animated-bg-text');

// Load data after 2.5 seconds
setTimeout(getData, 2500);

function getData() {

    header.innerHTML =
        '<img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=700" alt="Laptop">';

    title.innerHTML = 'Software Developer';

    excerpt.innerHTML =
        'Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore perferendis';

    profile_img.innerHTML =
        '<img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPMyMbR6D2CNvnaRzrEOxdPlJO-UFieFy2anhAx5s7y-HAn2NW81lrSj-h&s=10" alt="Author">';

    name.innerHTML = 'Aarya';

    date.innerHTML = 'Dec 18, 2026';

    // Remove animation classes
    animated_bgs.forEach((bg) => {
        bg.classList.remove('animated-bg');
    });

    animated_bg_texts.forEach((bg) => {
        bg.classList.remove('animated-bg-text');
    });
}
