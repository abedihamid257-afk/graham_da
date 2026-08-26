/* =========================================
   GRAHAM COMMANDS
========================================= */

const commands = [

    /* ================= BASIC ================= */

    {
        category: "basic",
        icon: "⚡",
        name: "فعال",
        code: "فعال",
        description: "فعال کردن گراهام در گروه."
    },

    {
        category: "basic",
        icon: "🔕",
        name: "غیرفعال",
        code: "غیرفعال",
        description: "غیرفعال کردن گراهام."
    },

    {
        category: "basic",
        icon: "🤖",
        name: "صحبت با گراهام",
        code: "گراهام {متن}",
        description: "ارسال پیام و صحبت مستقیم با گراهام."
    },

    {
        category: "basic",
        icon: "📖",
        name: "راهنما",
        code: "راهنما",
        description: "نمایش راهنمای دستورات."
    },

    {
        category: "basic",
        icon: "📋",
        name: "دستورات",
        code: "دستورات",
        description: "نمایش فهرست دستورات گراهام."
    },

    {
        category: "basic",
        icon: "📜",
        name: "قوانین",
        code: "قوانین",
        description: "نمایش قوانین گروه."
    },

    {
        category: "basic",
        icon: "⚙️",
        name: "تنظیمات",
        code: "تنظیمات",
        description: "نمایش تنظیمات و امکانات گروه."
    },

    {
        category: "basic",
        icon: "👑",
        name: "وضعیت گروه",
        code: "وضعیت",
        description: "نمایش وضعیت فعلی گروه."
    },


    /* ================= FUN ================= */

    {
        category: "fun",
        icon: "🎲",
        name: "تاس",
        code: "تاس",
        description: "انداختن تاس تصادفی."
    },

    {
        category: "fun",
        icon: "💣",
        name: "بمب‌بازی",
        code: "بمب",
        description: "شروع بازی بمب."
    },

    {
        category: "fun",
        icon: "⚽",
        name: "پنالتی",
        code: "پنالتی",
        description: "بازی پنالتی."
    },

    {
        category: "fun",
        icon: "🥅",
        name: "تاس گل",
        code: "تاس گل",
        description: "بازی تاس گل."
    },

    {
        category: "fun",
        icon: "❓",
        name: "گل یا پوچ",
        code: "گل یا پوچ",
        description: "بازی گل یا پوچ."
    },

    {
        category: "fun",
        icon: "😂",
        name: "جوک",
        code: "جوک",
        description: "دریافت یک جوک تصادفی."
    },

    {
        category: "fun",
        icon: "📝",
        name: "بیو",
        code: "بیو",
        description: "دریافت متن مناسب برای بیو."
    },

    {
        category: "fun",
        icon: "📚",
        name: "داستان",
        code: "داستان",
        description: "دریافت داستان تصادفی."
    },

    {
        category: "fun",
        icon: "👑",
        name: "سخن بزرگان",
        code: "سخن بزرگان",
        description: "نمایش سخن بزرگان."
    },

    {
        category: "fun",
        icon: "👻",
        name: "داستان ترسناک",
        code: "داستان ترسناک",
        description: "دریافت یک داستان ترسناک."
    },

    {
        category: "fun",
        icon: "❤️",
        name: "فال",
        code: "فال",
        description: "گرفتن فال تصادفی."
    },

    {
        category: "fun",
        icon: "🍀",
        name: "شانس",
        code: "شانس",
        description: "بررسی شانس شما."
    },


    /* ================= USEFUL ================= */

    {
        category: "useful",
        icon: "💬",
        name: "بگو",
        code: "بگو {متن}",
        description: "ارسال متن دلخواه شما."
    },

    {
        category: "useful",
        icon: "📅",
        name: "امروز",
        code: "امروز",
        description: "نمایش اطلاعات امروز."
    },

    {
        category: "useful",
        icon: "🗓️",
        name: "تاریخ",
        code: "تاریخ",
        description: "نمایش تاریخ."
    },

    {
        category: "useful",
        icon: "⏰",
        name: "ساعت",
        code: "ساعت",
        description: "نمایش ساعت فعلی."
    },

    {
        category: "useful",
        icon: "📊",
        name: "آمار",
        code: "آمار",
        description: "نمایش آمار."
    },

    {
        category: "useful",
        icon: "👥",
        name: "آمار گروه",
        code: "آمار گروه",
        description: "نمایش آمار گروه."
    },

    {
        category: "useful",
        icon: "🔊",
        name: "سخنگو روشن",
        code: "سخنگو روشن",
        description: "فعال کردن سخنگوی گراهام."
    },

    {
        category: "useful",
        icon: "🔇",
        name: "سخنگو خاموش",
        code: "سخنگو خاموش",
        description: "خاموش کردن سخنگوی گراهام."
    },

    {
        category: "useful",
        icon: "ℹ️",
        name: "اطلاعات گروه",
        code: "اطلاعات گروه",
        description: "نمایش اطلاعات گروه."
    },


    /* ================= OTHER ================= */

    {
        category: "other",
        icon: "✨",
        name: "سایر دستورات",
        code: "...",
        description: "دستورات متفرقه و قابلیت‌هایی که بعداً اضافه می‌شوند."
    },

    {
        category: "other",
        icon: "🚀",
        name: "دستورات جدید",
        code: "جدید",
        description: "دستورات تازه اضافه‌شده به گراهام."
    },

    {
        category: "other",
        icon: "🧪",
        name: "دستورات آزمایشی",
        code: "آزمایشی",
        description: "قابلیت‌هایی که در حال تست هستند."
    },

    {
        category: "other",
        icon: "📦",
        name: "متفرقه",
        code: "متفرقه",
        description: "دستوراتی که در دسته‌های دیگر قرار نمی‌گیرند."
    }

];


/* =========================================
   ELEMENTS
========================================= */

const basicList =
    document.getElementById("basicCommands");

const funList =
    document.getElementById("funCommands");

const usefulList =
    document.getElementById("usefulCommands");

const otherList =
    document.getElementById("otherCommands");

const searchInput =
    document.getElementById("searchInput");

const commandCount =
    document.getElementById("commandCount");


/* =========================================
   COMMAND COUNT
========================================= */

commandCount.innerText =
    commands.length;


/* =========================================
   RENDER COMMAND
========================================= */

function createCommand(command){

    return `

        <div class="command">

            <div class="command-info">

                <div class="command-icon">
                    ${command.icon}
                </div>

                <div>

                    <div class="command-name">
                        ${command.name}
                    </div>

                    <div class="command-description">
                        ${command.description}
                    </div>

                </div>

            </div>

            <div class="command-code">
                ${command.code}
            </div>

        </div>

    `;
}


/* =========================================
   RENDER ALL
========================================= */

function renderCommands(list = commands){

    const basic =
        list.filter(
            item => item.category === "basic"
        );

    const fun =
        list.filter(
            item => item.category === "fun"
        );

    const useful =
        list.filter(
            item => item.category === "useful"
        );

    const other =
        list.filter(
            item => item.category === "other"
        );


    renderCategory(
        basicList,
        basic
    );

    renderCategory(
        funList,
        fun
    );

    renderCategory(
        usefulList,
        useful
    );

    renderCategory(
        otherList,
        other
    );
}


/* =========================================
   RENDER CATEGORY
========================================= */

function renderCategory(element, list){

    if(list.length === 0){

        element.innerHTML = `

            <div class="no-result">
                🔍 دستوری پیدا نشد.
            </div>

        `;

        return;
    }


    element.innerHTML =
        list
        .map(createCommand)
        .join("");
}


/* =========================================
   SEARCH
========================================= */

searchInput.addEventListener(
    "input",
    function(){

        const query =
            this.value
            .trim()
            .toLowerCase();


        if(!query){

            renderCommands();

            return;
        }


        const filtered =
            commands.filter(command => {

                return (

                    command.name
                    .toLowerCase()
                    .includes(query)

                    ||

                    command.code
                    .toLowerCase()
                    .includes(query)

                    ||

                    command.description
                    .toLowerCase()
                    .includes(query)

                );

            });


        renderCommands(filtered);

    }
);


/* =========================================
   INITIALIZE
========================================= */

renderCommands();


/* =========================================
   SMOOTH NAVIGATION
========================================= */

document
.querySelectorAll('a[href^="#"]')
.forEach(link => {

    link.addEventListener(
        "click",
        function(event){

            const target =
                document.querySelector(
                    this.getAttribute("href")
                );

            if(target){

                event.preventDefault();

                target.scrollIntoView({
                    behavior:"smooth"
                });

            }

        }
    );

});
