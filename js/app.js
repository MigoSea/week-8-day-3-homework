// Local Vue Navigation Component
const SiteNav = {
    template: `
        <nav class="navbar navbar-expand-lg navbar-light">
            <div class="container-fluid">
                <a class="navbar-brand" href="#" @click.prevent="navigate('index.html')">🍽️ Food Blog</a>
                <button class="navbar-toggler" type="button" @click="toggleMenu" aria-label="Toggle navigation">
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" :class="{ show: menuOpen }" id="navbarNav">
                    <ul class="navbar-nav ms-auto">
                        <li class="nav-item">
                            <a class="nav-link" :class="{ active: isActive('index.html') }" href="#" @click.prevent="navigateTo('index.html')">Home</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link" :class="{ active: isActive('recipes.html') }" href="#" @click.prevent="navigateTo('recipes.html')">Recipes</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link" :class="{ active: isActive('lifestyles.html') }" href="#" @click.prevent="navigateTo('lifestyles.html')">Lifestyles</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link" :class="{ active: isActive('videos.html') }" href="#" @click.prevent="navigateTo('videos.html')">Videos</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link" :class="{ active: isActive('about.html') }" href="#" @click.prevent="navigateTo('about.html')">About</a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    `,
    data() {
        return {
            menuOpen: false
        };
    },
    methods: {
        navigate(page) {
            this.menuOpen = false;
            window.location.href = page;
        },
        navigateTo(page) {
            this.navigate(page);
        },
        toggleMenu() {
            this.menuOpen = !this.menuOpen;
        },
        isActive(page) {
            const url = window.location.href;
            return url.includes(page) || (url.endsWith('/') && page === 'index.html') || (!url.includes('.html') && page === 'index.html');
        }
    },
    mounted() {
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.navbar')) {
                this.menuOpen = false;
            }
        });
    }
};

// Blog Header Component
Vue.component('blog-header', {
    props: ['title'],
    template: '<header class="hero-section"><h1>{{ title }}</h1></header>'
});

// Comment Card Component
Vue.component('comment-card', {
    props: ['comment'],
    template: `
        <div class="post">
            <button class="profile-trigger" type="button" :aria-label="'View ' + comment.author + ' profile'" @click="$emit('profile-selected', comment)">
                <img :src="comment.profileImage" :alt="comment.author + ' profile placeholder'">
            </button>
            <span class="author">{{ comment.author }}</span> —
            <span class="date">{{ comment.date }}</span>
            <span class="reply" @click="$emit('profile-selected', comment)">{{ comment.reply }}</span>
            <p>{{ comment.body }}</p>
        </div>
    `
});

// Comments Section Component
Vue.component('comments-section', {
    props: ['comments', 'heading'],
    template: `
        <div>
            <h2>{{ heading }}</h2>
            <section id="blogposts">
                <comment-card
                    v-for="comment in comments"
                    :key="comment.author"
                    :comment="comment"
                    @profile-selected="$emit('profile-selected', $event)">
                </comment-card>
            </section>
        </div>
    `
});

// Main Vue Instance
document.addEventListener('DOMContentLoaded', function() {
    // Only initialize Vue if the app element exists
    if (document.getElementById('app')) {
        new Vue({
            el: '#app',
            components: {
                'site-nav': SiteNav
            },
            data: {
                title: 'White Chicken Chili',
                whiteChickenChili: {
                    image: 'images/chili.jpg',
                    alt: 'White Chicken Chili'
                },
                commentsHeading: 'Comments',
                profileVisible: false,
                selectedProfile: {
                    name: '',
                    foodieLevel: '',
                    bio: ''
                },
                profilePlaceholder: 'images/profile-placeholder.svg',
                comments: [
                    {
                        author: 'Brianna',
                        foodieLevel: 'Not provided in starter files',
                        bio: 'Author biography not provided in starter files.',
                        date: 'February 18, 2021 @ 3:30 pm',
                        reply: 'REPLY',
                        profileImage: 'images/profile-placeholder.svg',
                        body: 'Was amazing! My Walmart didn\'t have coriander in stock and didn\'t have ground cumin. I used serrano instead of jalapeño. It was just like my favorite tortilla soup from BJs. I am sending this recipe to my family. I want everyone to try it!'
                    },
                    {
                        author: 'LINH',
                        foodieLevel: 'Not provided in starter files',
                        bio: 'Author biography not provided in starter files.',
                        date: 'February 15, 2021 @ 9:46 am',
                        reply: 'REPLY',
                        profileImage: 'images/profile-placeholder.svg',
                        body: 'I just made this soup today and it\'s so tasty! didn\'t have corn at home but still turned out very good.  It\'s a winner!  I made beef chili for my parents; but since my dad has gout he can\'t eat beef; this white chicken chili is perfect for him.  Thank you Lisa!'
                    },
                    {
                        author: 'CATHERINE LEONARDO',
                        foodieLevel: 'Not provided in starter files',
                        bio: 'Author biography not provided in starter files.',
                        date: 'February 13, 2021 @ 12:58 pm',
                        reply: 'REPLY',
                        profileImage: 'images/profile-placeholder.svg',
                        body: 'I LOVE this White Chicken Chili! You are right, it is satiating meal—delicious with toasted bread. Refreshingly different taste than any chicken chili I\'ve made in the past. I made it exactly as written and added some chopped zucchini, carrots, and celery. Instead of shredding the chicken, I chopped it into small pieces. It freezes very well. Will be an all-time favorite, for sure.'
                    },
                    {
                        author: 'KALI',
                        foodieLevel: 'Not provided in starter files',
                        bio: 'Author biography not provided in starter files.',
                        date: 'February 13, 2021 @ 11:31 am',
                        reply: 'REPLY',
                        profileImage: 'images/profile-placeholder.svg',
                        body: 'This recipe is dynamite! My partner usually won\'t eat beans but he finished the whole pot (darn was hoping to have some for leftovers haha). This is crowd-pleaser that I am going to add to my regular recipe rotation. Thanks so much, Lisa!'
                    }
                ],
                copyright: '© Copyright FOOD BLOG'
            },
            methods: {
                showProfile(comment) {
                    this.selectedProfile = {
                        name: comment.author,
                        foodieLevel: comment.foodieLevel,
                        bio: comment.bio
                    };
                    this.profileVisible = true;
                },
                closeProfile() {
                    this.profileVisible = false;
                }
            }
        });
    }
});
