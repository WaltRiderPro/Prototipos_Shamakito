const SHAMAKITO_PRODUCTS = [
    {
        id: "caja-de-encaje",
        title: "CAJA DE ENCAJE",
        category: "Juguetes Didácticos",
        price: 250.0,
        rating: 4.8,
        ratingLabel: "4",
        reviewsCount: 42,
        age: "2–4 años",
        dimensions: "30 × 18 × 16 cm",
        material: "Madera certificada y pinturas al agua",
        badge: null,
        image: "assets/img/prod-caja-encaje.jpg",
        url: "producto.html?id=caja-de-encaje",
        description:
            "Caja de madera con piezas geométricas de colores que invita a clasificar, encajar y descubrir relaciones entre forma, tamaño y espacio.",
        purposeTitle: "Cada forma abre una posibilidad",
        purposeText:
            "El encaje permite comprobar, corregir y volver a intentar sin intervención adulta. Una experiencia concreta que fortalece la percepción espacial y la confianza.",
    },
    {
        id: "carrito-pasajero",
        title: "CARRITO PASAJERO",
        category: "Juguetes Didácticos",
        price: 45.0,
        rating: 4.9,
        ratingLabel: "4.9",
        reviewsCount: 28,
        age: "2–4 años",
        dimensions: "22 × 12 × 14 cm",
        material: "Madera certificada y ruedas de haya natural",
        badge: null,
        image: "assets/img/prod-carrito-pasajero.jpg",
        url: "producto.html?id=carrito-pasajero",
        description:
            "Vehículo de madera natural con pasajeros desmontables que estimula el juego simbólico, el desplazamiento libre y la coordinación motriz fina.",
        purposeTitle: "Movimiento libre e imaginación en marcha",
        purposeText:
            "Al deslizar el carrito y encajar sus pasajeros, el niño coordina fuerza, dirección y narrativa propia de forma autónoma.",
    },
    {
        id: "bloques-de-colores",
        title: "BLOQUES DE COLORES",
        category: "Juguetes Didácticos",
        price: 280.0,
        homePrice: 45.0,
        rating: 4.4,
        ratingLabel: "4.4",
        reviewsCount: 19,
        age: "2–4 años",
        dimensions: "34 × 24 × 8 cm",
        material: "Madera certificada con tintes botánicos no tóxicos",
        badge: null,
        image: "assets/img/prod-bloques-colores.jpg",
        url: "producto.html?id=bloques-de-colores",
        description:
            "Set de bloques sensoriales y geométricos en madera pulida para construir estructuras, explorar el equilibrio y clasificar por color y proporción.",
        purposeTitle: "Construir para comprender el equilibrio",
        purposeText:
            "La construcción libre con bloques introduce nociones tempranas de física, simetría, peso y resolución creativa de problemas.",
    },
    {
        id: "sonajero",
        title: "SONAJERO",
        category: "Juguetes Didácticos",
        price: 23.0,
        rating: 4.1,
        ratingLabel: "4.1",
        reviewsCount: 15,
        age: "0–2 años",
        dimensions: "14 × 7 × 7 cm",
        material: "Madera natural sin barniz y acabado sedoso",
        badge: "OFERTA",
        image: "assets/img/prod-sonajero.jpg",
        url: "producto.html?id=sonajero",
        description:
            "Sonajero ergonómico de madera natural con sonido suave y orgánico, diseñado para el agarre palmar del bebé y la estimulación auditiva respetuosa.",
        purposeTitle: "Primeros descubrimientos sensoriales",
        purposeText:
            "Su peso ligero y sonido acústico natural acompañan el reflejo de prensión y la relación causa–efecto desde los primeros meses.",
    },
    {
        id: "torre-de-argollas",
        title: "TORRE DE ARGOLLAS",
        category: "Juguetes Didácticos",
        price: 65.0,
        rating: 4.7,
        ratingLabel: "4.7",
        reviewsCount: 31,
        age: "0–2 años",
        dimensions: "16 × 16 × 24 cm",
        material: "Madera certificada con eje basculante de seguridad",
        badge: null,
        image: "assets/img/prod-torre-argollas.jpg",
        url: "producto.html?id=torre-de-argollas",
        description:
            "Torre apilable de argollas graduadas en madera que desarrolla la seriación por tamaño, la precisión óculo–manual y el control del movimiento.",
        purposeTitle: "Orden, tamaño y proporción en sus manos",
        purposeText:
            "Apilar y desapilar argollas permite visualizar secuencias de mayor a menor mientras perfecciona el movimiento de pinza y muñeca.",
    },
    {
        id: "rompecabezas",
        title: "ROMPECABEZAS",
        category: "Juguetes Didácticos",
        price: 89.0,
        rating: 5.0,
        ratingLabel: "5.0",
        reviewsCount: 24,
        age: "2–4 años",
        dimensions: "28 × 28 × 3 cm",
        material: "Madera contrachapada de abedul y pinturas al agua",
        badge: "NUEVO",
        image: "assets/img/prod-rompecabezas.jpg",
        url: "producto.html?id=rompecabezas",
        description:
            "Rompecabezas evolutivo en relieve de madera con piezas gruesas fáciles de manipular que estimulan la atención sostenida y la memoria visual.",
        purposeTitle: "Paciencia y visión del todo",
        purposeText:
            "Reconocer contornos y completar la figura brinda al niño una sensación inmediata de logro autónomo y concentración profunda.",
    },
    {
        id: "tablero-de-formas",
        title: "TABLERO DE FORMAS",
        category: "Juguetes Didácticos",
        price: 120.0,
        rating: 4.3,
        ratingLabel: "4.3",
        reviewsCount: 17,
        age: "2–4 años",
        dimensions: "32 × 22 × 4 cm",
        material: "Madera certificada con bordes redondeados",
        badge: null,
        image: "assets/img/prod-tablero-formas.jpg",
        url: "producto.html?id=tablero-de-formas",
        description:
            "Tablero sensorial Montessori para clasificar figuras geométricas, comparar alturas y asociar patrones de color de manera táctil.",
        purposeTitle: "Geometría táctil antes del papel",
        purposeText:
            "Tocar los bordes y vértices de cada pieza prepara la mente matemática y el trazo pre-escritor de forma natural.",
    },
    {
        id: "silla-infantil",
        title: "SILLA INFANTIL",
        category: "Mobiliario Infantil",
        price: 350.0,
        rating: 4.8,
        ratingLabel: "4.8",
        reviewsCount: 22,
        age: "2–4 años",
        dimensions: "34 × 32 × 52 cm",
        material: "Madera maciza certificada con acabado ecológico",
        badge: null,
        image: "assets/img/prod-silla-infantil.jpg",
        url: "producto.html?id=silla-infantil",
        description:
            "Silla ergonómica Montessori a la altura del niño para sentarse y levantarse con total independencia, fomentando su autonomía diaria.",
        purposeTitle: "Mobiliario a su medida para crecer libre",
        purposeText:
            "Cuando el entorno está adaptado a su escala, el niño decide cuándo sentarse a crear, leer o merendar sin depender del adulto.",
    },
    {
        id: "mesa-de-actividades",
        title: "MESA DE ACTIVIDADES",
        category: "Mobiliario Infantil",
        price: 420.0,
        rating: 4.6,
        ratingLabel: "4.6",
        reviewsCount: 14,
        age: "4–6 años",
        dimensions: "65 × 50 × 48 cm",
        material: "Madera maciza certificada de alta resistencia",
        badge: null,
        image: "assets/img/prod-mesa-actividades.jpg",
        url: "producto.html?id=mesa-de-actividades",
        description:
            "Mesa infantil de madera con superficie amplia y esquinas redondeadas, ideal para rincones de arte, lectura y trabajo con materiales Montessori.",
        purposeTitle: "Un espacio propio para concentrarse y crear",
        purposeText:
            "Delimitada y estable, invita a organizar sus materiales con orden y disfrutar largas sesiones de juego tranquilo.",
    },
];

const DEFAULT_CART = [
    { id: "caja-de-encaje", qty: 1 },
    { id: "carrito-pasajero", qty: 1 },
    { id: "bloques-de-colores", qty: 1 },
];

const DEFAULT_FAVS = [
    "caja-de-encaje",
    "carrito-pasajero",
    "bloques-de-colores",
];

const CART_STORAGE_KEY = "shamakito_cart_v1";
const COUPON_STORAGE_KEY = "shamakito_coupon_v1";
const FAVS_STORAGE_KEY = "shamakito_favs_v1";
const USERS_STORAGE_KEY = "shamakito_users_v1";
const SESSION_STORAGE_KEY = "shamakito_session_v1";
const ORDERS_STORAGE_KEY = "shamakito_orders_v1";
const ORDER_SEQ_STORAGE_KEY = "shamakito_order_seq_v1";

const PRIVATE_PAGES = [
    "perfil.html",
    "pedidos.html",
    "direcciones.html",
    "configuracion.html",
    "checkout.html",
    "pedido-confirmado.html",
];

const ALLOWED_REDIRECT_PAGES = [
    "index.html",
    "catalogo.html",
    "producto.html",
    "carrito.html",
    "checkout.html",
    "pedidos.html",
    "perfil.html",
    "favoritos.html",
    "direcciones.html",
    "configuracion.html",
    "design-system.html",
    "pedido-confirmado.html",
    "bienvenida.html",
];

/* ==========================================================================
   SESSION & USER UTILITIES (FASE 1 — Simulación solo front en localStorage)
   ========================================================================== */
function getCurrentPageName() {
    const raw = (window.location.pathname.split("/").pop() || "index.html")
        .split("?")[0]
        .split("#")[0]
        .toLowerCase();
    return raw || "index.html";
}

function getCurrentRelativeUrl() {
    return `${getCurrentPageName()}${window.location.search || ""}`;
}

function getFirstName(fullName) {
    const clean = String(fullName || "").trim();
    if (!clean) return "Usuario";
    return clean.split(/\s+/)[0] || "Usuario";
}

function getUserInitial(fullName) {
    const first = getFirstName(fullName);
    return first ? first.charAt(0).toUpperCase() : "U";
}

function formatMemberSince(isoString) {
    if (!isoString) return "Miembro de Shamakito";
    try {
        const date = new Date(isoString);
        if (Number.isNaN(date.getTime())) return "Miembro de Shamakito";
        const month = date.toLocaleDateString("es-PE", { month: "long" });
        const year = date.getFullYear();
        return `Miembro desde ${month} de ${year}`;
    } catch (e) {
        return "Miembro de Shamakito";
    }
}

function getUsers() {
    try {
        const raw = localStorage.getItem(USERS_STORAGE_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
        return [];
    }
}

function saveUsers(users) {
    try {
        localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
    } catch (e) {}
}

function seedDemoUser() {
    const users = getUsers();
    const exists = users.some(
        (u) =>
            u &&
            typeof u.email === "string" &&
            u.email.trim().toLowerCase() === "demo@shamakito.pe",
    );
    if (exists) return;

    users.push({
        id: "usr-demo-fabricio",
        nombre: "Fabricio Cabrera Medina",
        email: "demo@shamakito.pe",
        // SIMULACIÓN SOLO FRONT: contraseña de prueba almacenada en localStorage únicamente para la demo.
        password: "Demo1234",
        creado: "2025-01-15T10:00:00.000Z",
        esDemo: true,
        edadHijo: null,
        direcciones: [
            {
                id: "dir-demo-1",
                etiqueta: "Casa",
                direccion: "Av. Los Álamos 123, dpto. 201",
                distrito: "Miraflores, Lima",
                referencia: "Departamento 201",
                principal: true,
            },
            {
                id: "dir-demo-2",
                etiqueta: "Taller / Oficina",
                direccion: "Av. Conquistadores 450, of. 302",
                distrito: "San Isidro, Lima",
                referencia: "Recepción de lunes a viernes (9am – 6pm)",
                principal: false,
            },
        ],
        favoritos: [...DEFAULT_FAVS],
    });
    saveUsers(users);
}

function getSession() {
    try {
        const raw =
            localStorage.getItem(SESSION_STORAGE_KEY) ||
            sessionStorage.getItem(SESSION_STORAGE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (!parsed || !parsed.userId || !parsed.email) return null;
        return parsed;
    } catch (e) {
        return null;
    }
}

function setSession(user, recordar = true) {
    const sessionData = {
        userId: user.id,
        nombre: user.nombre,
        email: user.email,
        inicio: new Date().toISOString(),
        recordar: Boolean(recordar),
    };
    try {
        localStorage.removeItem(SESSION_STORAGE_KEY);
        sessionStorage.removeItem(SESSION_STORAGE_KEY);
        const serialized = JSON.stringify(sessionData);
        if (sessionData.recordar) {
            localStorage.setItem(SESSION_STORAGE_KEY, serialized);
        } else {
            sessionStorage.setItem(SESSION_STORAGE_KEY, serialized);
        }
    } catch (e) {}
    return sessionData;
}

function clearSession() {
    try {
        localStorage.removeItem(SESSION_STORAGE_KEY);
        sessionStorage.removeItem(SESSION_STORAGE_KEY);
    } catch (e) {}
}

function findUserByEmail(email) {
    const target = String(email || "").trim().toLowerCase();
    if (!target) return null;
    return (
        getUsers().find(
            (u) =>
                u &&
                typeof u.email === "string" &&
                u.email.trim().toLowerCase() === target,
        ) || null
    );
}

function getCurrentUser() {
    const session = getSession();
    if (!session) return null;
    const users = getUsers();
    const byId = users.find((u) => u && u.id === session.userId);
    if (byId) return byId;
    return findUserByEmail(session.email);
}

function isLoggedIn() {
    return Boolean(getCurrentUser());
}

function safeRedirect(target) {
    if (!target || typeof target !== "string") return "perfil.html";
    const trimmed = target.trim();
    if (
        !trimmed ||
        trimmed.includes("://") ||
        trimmed.startsWith("//") ||
        trimmed.includes("\\") ||
        trimmed.includes("..")
    ) {
        return "perfil.html";
    }
    if (!/^[a-z0-9-]+\.html(\?[a-zA-Z0-9_=&%.-]*)?(#[a-zA-Z0-9_-]*)?$/i.test(trimmed)) {
        return "perfil.html";
    }
    const baseName = trimmed.split("?")[0].split("#")[0].toLowerCase();
    if (
        !baseName.endsWith(".html") ||
        !ALLOWED_REDIRECT_PAGES.includes(baseName)
    ) {
        return "perfil.html";
    }
    return trimmed;
}

function requireAuth() {
    const page = getCurrentPageName();
    if (PRIVATE_PAGES.includes(page)) {
        if (!isLoggedIn()) {
            document.documentElement.style.visibility = "hidden";
            if (document.body) {
                document.body.classList.add("auth-guard-pending");
            }
            const redirectUrl = `login.html?redirect=${encodeURIComponent(getCurrentRelativeUrl())}`;
            window.location.replace(redirectUrl);
            return false;
        }
        document.documentElement.style.visibility = "";
        if (document.body) {
            document.body.classList.remove("auth-guard-pending");
        }
        return true;
    }

    if (page === "login.html" && isLoggedIn()) {
        document.documentElement.style.visibility = "hidden";
        if (document.body) {
            document.body.classList.add("auth-guard-pending");
        }
        window.location.replace("perfil.html");
        return false;
    }

    document.documentElement.style.visibility = "";
    if (document.body) {
        document.body.classList.remove("auth-guard-pending");
    }
    return true;
}

/* ==========================================================================
   ORDERS STORAGE & HELPERS (FASE 2 — Simulación solo front en localStorage)
   ========================================================================== */
function getOrders() {
    try {
        const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
        return [];
    }
}

function saveOrders(orders) {
    try {
        localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch (e) {}
}

function getNextOrderCode() {
    let seq = 1;
    try {
        const raw = localStorage.getItem(ORDER_SEQ_STORAGE_KEY);
        const parsed = parseInt(raw, 10);
        if (!Number.isNaN(parsed) && parsed >= 1) {
            seq = parsed;
        }
        const nextSeq = seq + 1;
        localStorage.setItem(ORDER_SEQ_STORAGE_KEY, String(nextSeq));
        const year = new Date().getFullYear();
        return `SHK-${year}-${String(nextSeq).padStart(3, "0")}`;
    } catch (e) {
        const year = new Date().getFullYear();
        return `SHK-${year}-002`;
    }
}

function seedDemoOrders() {
    try {
        if (localStorage.getItem(ORDER_SEQ_STORAGE_KEY) === null) {
            localStorage.setItem(ORDER_SEQ_STORAGE_KEY, "1");
        }
        if (localStorage.getItem(ORDERS_STORAGE_KEY) !== null) return;
    } catch (e) {
        return;
    }

    const demoOrders = [
        {
            codigo: "SHK-2026-001",
            userId: "usr-demo-fabricio",
            fecha: "2026-10-01T15:30:00.000Z",
            items: [{ id: "caja-de-encaje", qty: 1, precio: 250.0 }],
            subtotal: 250.0,
            descuento: 0,
            cupon: null,
            envio: 0,
            total: 250.0,
            direccion: "Casa · Av. Los Álamos 123, dpto. 201 · Miraflores, Lima",
            distrito: "Miraflores, Lima",
            metodoEnvio: "Envío a domicilio",
            metodoPago: "Yape / Plin",
            estado: "preparacion",
            historial: [
                { estado: "preparacion", fecha: "2026-10-01T15:30:00.000Z" },
            ],
        },
        {
            codigo: "SHK-1048",
            userId: "usr-demo-fabricio",
            fecha: "2026-09-28T11:20:00.000Z",
            items: [
                { id: "caja-de-encaje", qty: 1, precio: 250.0 },
                { id: "sonajero", qty: 1, precio: 23.0 },
            ],
            subtotal: 273.0,
            descuento: 0,
            cupon: null,
            envio: 0,
            total: 273.0,
            direccion: "Casa · Av. Los Álamos 123, dpto. 201 · Miraflores, Lima",
            distrito: "Miraflores, Lima",
            metodoEnvio: "Envío a domicilio",
            metodoPago: "Yape / Plin",
            estado: "entregados",
            historial: [
                { estado: "preparacion", fecha: "2026-09-26T09:00:00.000Z" },
                { estado: "enviados", fecha: "2026-09-27T10:00:00.000Z" },
                { estado: "entregados", fecha: "2026-09-28T11:20:00.000Z" },
            ],
        },
        {
            codigo: "SHK-1029",
            userId: "usr-demo-fabricio",
            fecha: "2026-09-12T09:15:00.000Z",
            items: [{ id: "carrito-pasajero", qty: 1, precio: 45.0 }],
            subtotal: 45.0,
            descuento: 0,
            cupon: null,
            envio: 0,
            total: 45.0,
            direccion: "Casa · Av. Los Álamos 123, dpto. 201 · Miraflores, Lima",
            distrito: "Miraflores, Lima",
            metodoEnvio: "Envío a domicilio",
            metodoPago: "Tarjeta Visa / MC",
            estado: "enviados",
            historial: [
                { estado: "preparacion", fecha: "2026-09-11T10:00:00.000Z" },
                { estado: "enviados", fecha: "2026-09-12T09:15:00.000Z" },
            ],
        },
        {
            codigo: "SHK-0984",
            userId: "usr-demo-fabricio",
            fecha: "2026-08-19T14:40:00.000Z",
            items: [{ id: "bloques-de-colores", qty: 1, precio: 280.0 }],
            subtotal: 280.0,
            descuento: 0,
            cupon: null,
            envio: 0,
            total: 280.0,
            direccion: "Casa · Av. Los Álamos 123, dpto. 201 · Miraflores, Lima",
            distrito: "Miraflores, Lima",
            metodoEnvio: "Envío a domicilio",
            metodoPago: "Pago contra entrega",
            estado: "entregados",
            historial: [
                { estado: "preparacion", fecha: "2026-08-17T10:00:00.000Z" },
                { estado: "enviados", fecha: "2026-08-18T11:00:00.000Z" },
                { estado: "entregados", fecha: "2026-08-19T14:40:00.000Z" },
            ],
        },
    ];
    saveOrders(demoOrders);
}

function formatOrderDate(isoString) {
    if (!isoString) return "";
    try {
        const d = new Date(isoString);
        if (Number.isNaN(d.getTime())) return "";
        return d.toLocaleDateString("es-PE", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    } catch (e) {
        return "";
    }
}

function addBusinessDays(baseDate, businessDays) {
    const result = new Date(baseDate.getTime());
    let added = 0;
    while (added < businessDays) {
        result.setDate(result.getDate() + 1);
        if (result.getDay() !== 0) {
            added++;
        }
    }
    return result;
}

function getEstimatedDeliveryText(order) {
    if (!order) return "";
    if (order.metodoEnvio === "Recojo en tienda") {
        return "Disponible para recojo en 24 horas hábiles · Taller Miraflores";
    }
    const base = order.fecha ? new Date(order.fecha) : new Date();
    const safeBase = Number.isNaN(base.getTime()) ? new Date() : base;
    const zoneText = `${order.distrito || ""} ${order.direccion || ""}`.toLowerCase();
    const isLima = zoneText.includes("lima");
    const minDays = isLima ? 1 : 3;
    const maxDays = isLima ? 2 : 5;
    const minDate = formatOrderDate(addBusinessDays(safeBase, minDays).toISOString());
    const maxDate = formatOrderDate(addBusinessDays(safeBase, maxDays).toISOString());
    return `Entre ${minDate} y ${maxDate} (${isLima ? "Lima: 1–2 días hábiles" : "Provincias: 3–5 días hábiles"})`;
}

function renderEmptyStateMarkup({ icon = "orders", title, text, ctaLabel, ctaHref }) {
    return `
        <div class="shk-empty-state">
            <div class="shk-empty-icon-circle">${getSvgIcon(icon, 26)}</div>
            <h3>${title}</h3>
            <p>${text}</p>
            ${ctaLabel && ctaHref ? `<a href="${ctaHref}" class="btn btn-cta">${ctaLabel}</a>` : ""}
        </div>
    `;
}

seedDemoUser();
seedDemoOrders();
const AUTH_ALLOWED = requireAuth();

/* ==========================================================================
   SMOOTH PAGE TRANSITION CONTROLLER (300ms Easing between HTML files)
   ========================================================================== */
function navigateWithTransition(targetUrl) {
    if (!targetUrl) return;
    const bar = document.getElementById("shamakitoTransitionBar");
    if (bar) bar.classList.add("active");
    document.body.classList.add("page-leaving");
    setTimeout(() => {
        window.location.href = targetUrl;
    }, 240);
}

function initPageTransitions() {
    // Create top transition progress bar
    let bar = document.getElementById("shamakitoTransitionBar");
    if (!bar) {
        bar = document.createElement("div");
        bar.id = "shamakitoTransitionBar";
        bar.className = "page-transition-bar";
        document.body.appendChild(bar);
    }

    // Ensure body is visible if restored from bfcache (Back/Forward button)
    window.addEventListener("pageshow", () => {
        document.body.classList.remove("page-leaving");
        if (bar) bar.classList.remove("active");
        if (requireAuth()) {
            renderSessionHeader();
            renderSessionUserInfo();
        }
    });

    // Intercept clicks on links pointing to another local .html page
    document.addEventListener("click", (e) => {
        const link = e.target.closest("a[href]");
        if (!link) return;

        // Ignore modified clicks, new tabs, downloads, logout actions, or external protocols
        if (
            e.defaultPrevented ||
            e.button !== 0 ||
            e.metaKey ||
            e.ctrlKey ||
            e.shiftKey ||
            e.altKey ||
            link.target === "_blank" ||
            link.hasAttribute("download") ||
            link.classList.contains("js-logout-action") ||
            link.dataset.noTransition === "true"
        ) {
            return;
        }

        const rawHref = link.getAttribute("href");
        if (
            !rawHref ||
            rawHref.startsWith("#") ||
            rawHref.startsWith("mailto:") ||
            rawHref.startsWith("tel:") ||
            rawHref.startsWith("javascript:")
        ) {
            return;
        }

        // Check if same-page hash change or checkout navigation requiring auth
        try {
            const target = new URL(rawHref, window.location.href);
            const current = new URL(window.location.href);
            if (
                target.origin === current.origin &&
                target.pathname === current.pathname &&
                target.search === current.search &&
                target.hash
            ) {
                return;
            }
            const targetPage = (target.pathname.split("/").pop() || "").toLowerCase();
            if (targetPage === "checkout.html" && !isLoggedIn()) {
                e.preventDefault();
                const drawer = document.getElementById("mobileDrawer");
                const backdrop = document.getElementById("mobileDrawerBackdrop");
                if (drawer) drawer.classList.remove("open");
                if (backdrop) backdrop.classList.remove("open");
                openAuthGateModal("checkout.html");
                return;
            }
        } catch (err) {}

        e.preventDefault();
        navigateWithTransition(rawHref);
    });
}

/* ==========================================================================
   STORAGE HELPERS (Cart, Coupon, Favorites)
   ========================================================================== */
function getCart() {
    try {
        const raw = localStorage.getItem(CART_STORAGE_KEY);
        if (!raw) {
            localStorage.setItem(
                CART_STORAGE_KEY,
                JSON.stringify(DEFAULT_CART),
            );
            return [...DEFAULT_CART];
        }
        return JSON.parse(raw);
    } catch (e) {
        return [...DEFAULT_CART];
    }
}

function saveCart(cart) {
    try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (e) {}
    updateCartBadges();
}

function getCoupon() {
    try {
        const raw = localStorage.getItem(COUPON_STORAGE_KEY);
        if (raw === null) {
            localStorage.setItem(COUPON_STORAGE_KEY, "SHAMAKITO10");
            return "SHAMAKITO10";
        }
        return raw;
    } catch (e) {
        return "SHAMAKITO10";
    }
}

function setCoupon(code) {
    try {
        localStorage.setItem(COUPON_STORAGE_KEY, code);
    } catch (e) {}
}

function getFavorites() {
    try {
        const raw = localStorage.getItem(FAVS_STORAGE_KEY);
        if (!raw) {
            localStorage.setItem(
                FAVS_STORAGE_KEY,
                JSON.stringify(DEFAULT_FAVS),
            );
            return [...DEFAULT_FAVS];
        }
        return JSON.parse(raw);
    } catch (e) {
        return [...DEFAULT_FAVS];
    }
}

function saveFavorites(favs) {
    try {
        localStorage.setItem(FAVS_STORAGE_KEY, JSON.stringify(favs));
    } catch (e) {}
    updateFavBadges();
}

function toggleFavoriteId(prodId) {
    const favs = getFavorites();
    const idx = favs.indexOf(prodId);
    let added = false;
    if (idx >= 0) {
        favs.splice(idx, 1);
    } else {
        favs.push(prodId);
        added = true;
    }
    saveFavorites(favs);
    return added;
}

function updateCartBadges() {
    const cart = getCart();
    const totalCount = cart.reduce((acc, item) => acc + item.qty, 0);
    document.querySelectorAll(".js-cart-count").forEach((el) => {
        el.textContent = totalCount;
    });
}

function updateFavBadges() {
    const favs = getFavorites();
    document.querySelectorAll(".js-fav-count").forEach((el) => {
        el.textContent = favs.length;
    });
}

function showToast(message) {
    let toast = document.getElementById("shamakito-toast");
    if (!toast) {
        toast = document.createElement("div");
        toast.id = "shamakito-toast";
        toast.className = "toast-notification";
        (document.documentElement || document.body).appendChild(toast);
    }
    toast.innerHTML = `<svg class="icon-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg> <span>${message}</span>`;
    toast.classList.add("show");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2600);
}

function addToCart(productId, qty = 1) {
    const cart = getCart();
    const existing = cart.find((i) => i.id === productId);
    if (existing) {
        existing.qty += qty;
    } else {
        cart.push({ id: productId, qty });
    }
    saveCart(cart);
    const prod = SHAMAKITO_PRODUCTS.find((p) => p.id === productId);
    showToast(`${prod ? prod.title : "Producto"} agregado al carrito`);
}

/* ==========================================================================
   SESSION HEADER, DROPDOWN & LOGOUT HANDLERS
   ========================================================================== */
function getSvgIcon(name, size = 16) {
    const common = `class="icon-svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"`;
    const icons = {
        user: `<svg ${common}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
        orders: `<svg ${common}><path d="M16.5 9.4 7.55 4.24"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.29 7 12 12 20.71 7"/><line x1="12" y1="22" x2="12" y2="12"/></svg>`,
        heart: `<svg ${common}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
        pin: `<svg ${common}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
        settings: `<svg ${common}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
        logout: `<svg ${common}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`,
        chevronRight: `<svg ${common}><polyline points="9 18 15 12 9 6"/></svg>`,
        chevronDown: `<svg ${common}><polyline points="6 9 12 15 18 9"/></svg>`,
        eye: `<svg ${common}><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
        eyeOff: `<svg ${common}><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`,
        lock: `<svg ${common}><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
        close: `<svg ${common}><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
        checkCircle: `<svg ${common}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`,
        alertCircle: `<svg ${common}><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
        check: `<svg ${common}><polyline points="20 6 9 17 4 12"/></svg>`,
        building: `<svg ${common}><rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><line x1="9" y1="6" x2="9.01" y2="6"/><line x1="15" y1="6" x2="15.01" y2="6"/><line x1="9" y1="10" x2="9.01" y2="10"/><line x1="15" y1="10" x2="15.01" y2="10"/><line x1="9" y1="14" x2="9.01" y2="14"/><line x1="15" y1="14" x2="15.01" y2="14"/><path d="M9 22v-4h6v4"/></svg>`,
        bag: `<svg ${common}><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,
        truck: `<svg ${common}><rect x="1" y="3" width="15" height="13" rx="1"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>`,
        shield: `<svg ${common}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    };
    return icons[name] || "";
}

/* ==========================================================================
   ACCESSIBLE MODALS & AUTH GATE MODAL (FASE 2)
   ========================================================================== */
let _activeModalCleanup = null;

function closeActiveModal() {
    if (typeof _activeModalCleanup === "function") {
        _activeModalCleanup();
        _activeModalCleanup = null;
    }
}

function openAccessibleModal({ id = "shamakitoModal", titleId = "shamakitoModalTitle", contentHtml, onMount }) {
    closeActiveModal();

    const previousFocus = document.activeElement;
    const backdrop = document.createElement("div");
    backdrop.id = id;
    backdrop.className = "shk-modal-backdrop";
    backdrop.innerHTML = `
        <div class="shk-modal-dialog" role="dialog" aria-modal="true" aria-labelledby="${titleId}" tabindex="-1">
            <button type="button" class="shk-modal-close js-modal-close" aria-label="Cerrar ventana">
                ${getSvgIcon("close", 18)}
            </button>
            ${contentHtml}
        </div>
    `;

    (document.documentElement || document.body).appendChild(backdrop);

    const dialog = backdrop.querySelector(".shk-modal-dialog");
    const getFocusable = () =>
        Array.from(
            dialog.querySelectorAll(
                'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
            ),
        );

    const handleKeydown = (e) => {
        if (e.key === "Escape") {
            e.preventDefault();
            closeActiveModal();
            return;
        }
        if (e.key === "Tab") {
            const focusables = getFocusable();
            if (focusables.length === 0) {
                e.preventDefault();
                dialog.focus();
                return;
            }
            const first = focusables[0];
            const last = focusables[focusables.length - 1];
            if (e.shiftKey && (document.activeElement === first || document.activeElement === dialog)) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        }
    };

    backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop || e.target.closest(".js-modal-close")) {
            e.preventDefault();
            closeActiveModal();
        }
    });
    document.addEventListener("keydown", handleKeydown);

    _activeModalCleanup = () => {
        document.removeEventListener("keydown", handleKeydown);
        backdrop.remove();
        if (previousFocus && typeof previousFocus.focus === "function") {
            previousFocus.focus();
        }
    };

    if (typeof onMount === "function") {
        onMount(dialog, closeActiveModal);
    }

    const focusables = getFocusable();
    if (focusables.length > 0) {
        const primaryTarget = dialog.querySelector("[data-modal-initial-focus]") || focusables[0];
        primaryTarget.focus();
    } else {
        dialog.focus();
    }

    return closeActiveModal;
}

function openAuthGateModal(redirect = "checkout.html") {
    const target = safeRedirect(redirect || "checkout.html");
    const encoded = encodeURIComponent(target);

    openAccessibleModal({
        id: "authGateModal",
        titleId: "authGateModalTitle",
        contentHtml: `
            <div class="shk-modal-body">
                <div class="shk-modal-icon-circle">${getSvgIcon("lock", 24)}</div>
                <h2 id="authGateModalTitle" class="shk-modal-title">Inicia sesión para continuar con tu compra</h2>
                <p class="shk-modal-text">Tu carrito se guarda mientras ingresas</p>
                <div class="shk-modal-actions">
                    <a href="login.html?redirect=${encoded}" class="btn btn-cta" data-modal-initial-focus>Iniciar sesión</a>
                    <a href="registro.html?redirect=${encoded}" class="btn btn-outline">Crear cuenta</a>
                    <button type="button" class="shk-modal-link-btn js-modal-close">Seguir comprando</button>
                </div>
            </div>
        `,
    });
}

function openCancelOrderModal(orderCode, onConfirm) {
    openAccessibleModal({
        id: "cancelOrderModal",
        titleId: "cancelOrderModalTitle",
        contentHtml: `
            <div class="shk-modal-body">
                <div class="shk-modal-icon-circle shk-modal-icon-danger">${getSvgIcon("alertCircle", 24)}</div>
                <h2 id="cancelOrderModalTitle" class="shk-modal-title">¿Cancelar el pedido #${orderCode}?</h2>
                <p class="shk-modal-text">Esta acción cambiará el estado de tu pedido a cancelado en tu historial.</p>
                <div class="shk-modal-actions shk-modal-actions-row">
                    <button type="button" class="btn btn-outline js-modal-close" data-modal-initial-focus>Mantener pedido</button>
                    <button type="button" class="btn btn-danger-outline js-confirm-cancel-order">Sí, cancelar pedido</button>
                </div>
            </div>
        `,
        onMount: (dialog, closeFn) => {
            const confirmBtn = dialog.querySelector(".js-confirm-cancel-order");
            if (confirmBtn) {
                confirmBtn.addEventListener("click", () => {
                    closeFn();
                    if (typeof onConfirm === "function") onConfirm();
                });
            }
        },
    });
}

function consumeFlashToast() {
    try {
        const msg = sessionStorage.getItem("shamakito_flash_toast_v1");
        if (msg) {
            sessionStorage.removeItem("shamakito_flash_toast_v1");
            showToast(msg);
        }
    } catch (e) {}
}

function handleLogout() {
    clearSession();

    const drawer = document.getElementById("mobileDrawer");
    const backdrop = document.getElementById("mobileDrawerBackdrop");
    if (drawer) drawer.classList.remove("open");
    if (backdrop) backdrop.classList.remove("open");

    showToast("Cerraste sesión");

    if (PRIVATE_PAGES.includes(getCurrentPageName())) {
        try {
            sessionStorage.setItem(
                "shamakito_flash_toast_v1",
                "Cerraste sesión",
            );
        } catch (e) {}
        setTimeout(() => {
            navigateWithTransition("index.html");
        }, 280);
    } else {
        renderSessionHeader();
    }
}

function closeUserDropdown() {
    const trigger = document.getElementById("userMenuTrigger");
    const menu = document.getElementById("userAccountDropdown");
    if (trigger) trigger.setAttribute("aria-expanded", "false");
    if (menu) menu.hidden = true;
}

function bindGlobalUserMenuListeners() {
    if (window._shkUserMenuListenersBound) return;
    window._shkUserMenuListenersBound = true;

    document.addEventListener("click", (e) => {
        const wrapper = e.target.closest(".user-menu-wrapper");
        if (!wrapper) {
            closeUserDropdown();
        }

        const logoutTrigger = e.target.closest(".js-logout-action");
        if (logoutTrigger) {
            e.preventDefault();
            closeUserDropdown();
            handleLogout();
        }
    });

    document.addEventListener("keydown", (e) => {
        const menu = document.getElementById("userAccountDropdown");
        const trigger = document.getElementById("userMenuTrigger");
        if (!menu || menu.hidden) return;

        if (e.key === "Escape") {
            e.preventDefault();
            closeUserDropdown();
            if (trigger) trigger.focus();
            return;
        }

        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            const items = Array.from(menu.querySelectorAll('[role="menuitem"]'));
            if (items.length === 0) return;
            e.preventDefault();
            const currentIndex = items.indexOf(document.activeElement);
            let nextIndex = 0;
            if (e.key === "ArrowDown") {
                nextIndex =
                    currentIndex >= 0 ? (currentIndex + 1) % items.length : 0;
            } else {
                nextIndex =
                    currentIndex > 0 ? currentIndex - 1 : items.length - 1;
            }
            items[nextIndex].focus();
        }
    });
}

function renderSessionHeader() {
    bindGlobalUserMenuListeners();

    const user = getCurrentUser();
    const currentPage = getCurrentPageName();
    const loginRedirectHref =
        currentPage === "login.html" || currentPage === "registro.html"
            ? "login.html"
            : `login.html?redirect=${encodeURIComponent(getCurrentRelativeUrl())}`;

    // 1. Cabecera escritorio/tablet (.nav-links)
    const headerSlot =
        document.querySelector(".nav-links .js-session-header-slot") ||
        document.querySelector(".nav-links .user-pill");

    if (headerSlot) {
        if (!user) {
            const guestWrap = document.createElement("div");
            guestWrap.className = "session-auth-actions js-session-header-slot";
            guestWrap.innerHTML = `
                <a href="${loginRedirectHref}" class="nav-pill nav-auth-login">Iniciar sesión</a>
                <a href="registro.html" class="nav-pill nav-auth-register">Crear cuenta</a>
            `;
            headerSlot.replaceWith(guestWrap);
        } else {
            const firstName = getFirstName(user.nombre);
            const initial = getUserInitial(user.nombre);
            const accountPages = [
                "perfil.html",
                "pedidos.html",
                "favoritos.html",
                "direcciones.html",
                "configuracion.html",
            ];
            const isAccountPage = accountPages.includes(currentPage);

            const menuWrap = document.createElement("div");
            menuWrap.className = "user-menu-wrapper js-session-header-slot";
            menuWrap.innerHTML = `
                <button
                    type="button"
                    class="user-pill user-menu-trigger${isAccountPage ? " active" : ""}"
                    id="userMenuTrigger"
                    aria-expanded="false"
                    aria-haspopup="menu"
                    aria-controls="userAccountDropdown"
                >
                    <span class="user-initial" aria-hidden="true">${initial}</span>
                    <span>${firstName.toUpperCase()}</span>
                    <span class="user-caret">${getSvgIcon("chevronDown", 12)}</span>
                </button>
                <div class="user-dropdown-menu" id="userAccountDropdown" role="menu" hidden>
                    <div class="user-dropdown-header">
                        <strong>${user.nombre}</strong>
                        <span>${user.email}</span>
                    </div>
                    <a href="perfil.html" class="user-dropdown-item${currentPage === "perfil.html" ? " active" : ""}" role="menuitem">
                        ${getSvgIcon("user", 15)}
                        <span>Mi perfil</span>
                    </a>
                    <a href="pedidos.html" class="user-dropdown-item${currentPage === "pedidos.html" ? " active" : ""}" role="menuitem">
                        ${getSvgIcon("orders", 15)}
                        <span>Mis pedidos</span>
                    </a>
                    <a href="favoritos.html" class="user-dropdown-item${currentPage === "favoritos.html" ? " active" : ""}" role="menuitem">
                        ${getSvgIcon("heart", 15)}
                        <span>Mis favoritos</span>
                    </a>
                    <a href="direcciones.html" class="user-dropdown-item${currentPage === "direcciones.html" ? " active" : ""}" role="menuitem">
                        ${getSvgIcon("pin", 15)}
                        <span>Mis direcciones</span>
                    </a>
                    <a href="configuracion.html" class="user-dropdown-item${currentPage === "configuracion.html" ? " active" : ""}" role="menuitem">
                        ${getSvgIcon("settings", 15)}
                        <span>Configuración</span>
                    </a>
                    <div class="user-dropdown-divider" role="separator"></div>
                    <button type="button" class="user-dropdown-item user-dropdown-logout js-logout-action" role="menuitem">
                        ${getSvgIcon("logout", 15)}
                        <span>Cerrar sesión</span>
                    </button>
                </div>
            `;
            headerSlot.replaceWith(menuWrap);

            const triggerBtn = menuWrap.querySelector("#userMenuTrigger");
            const dropdownMenu = menuWrap.querySelector("#userAccountDropdown");
            if (triggerBtn && dropdownMenu) {
                triggerBtn.addEventListener("click", (e) => {
                    e.stopPropagation();
                    const willOpen = dropdownMenu.hidden;
                    dropdownMenu.hidden = !willOpen;
                    triggerBtn.setAttribute(
                        "aria-expanded",
                        willOpen ? "true" : "false",
                    );
                });
            }
        }
    }

    // 2. Drawer móvil (#mobileDrawer)
    const drawerNav = document.querySelector("#mobileDrawer .drawer-nav");
    if (drawerNav) {
        drawerNav
            .querySelectorAll(".js-drawer-register-link")
            .forEach((node) => node.remove());

        const authNode =
            drawerNav.querySelector(".js-drawer-auth-link") ||
            drawerNav.querySelector('.drawer-link[href^="login.html"]');

        if (authNode) {
            if (!user) {
                const loginLink = document.createElement("a");
                loginLink.href = loginRedirectHref;
                loginLink.className = "drawer-link js-drawer-auth-link";
                loginLink.innerHTML = `Iniciar sesión ${getSvgIcon("chevronRight", 15)}`;

                const registerLink = document.createElement("a");
                registerLink.href = "registro.html";
                registerLink.className =
                    "drawer-link drawer-link-cta js-drawer-register-link";
                registerLink.innerHTML = `Crear cuenta ${getSvgIcon("chevronRight", 15)}`;

                authNode.replaceWith(loginLink);
                loginLink.insertAdjacentElement("afterend", registerLink);
            } else {
                const logoutBtn = document.createElement("button");
                logoutBtn.type = "button";
                logoutBtn.className =
                    "drawer-link drawer-logout-btn js-drawer-auth-link js-logout-action";
                logoutBtn.innerHTML = `Cerrar sesión ${getSvgIcon("logout", 15)}`;
                authNode.replaceWith(logoutBtn);
            }
        }
    }

    // 3. Sidebar de cuenta (.profile-nav-list)
    const sidebarAuth =
        document.querySelector(".profile-nav-list .js-sidebar-auth-action") ||
        document.querySelector('.profile-nav-list a.profile-nav-btn[href^="login.html"]');
    if (sidebarAuth) {
        if (user) {
            const logoutSideBtn = document.createElement("button");
            logoutSideBtn.type = "button";
            logoutSideBtn.className =
                "profile-nav-btn js-sidebar-auth-action js-logout-action";
            logoutSideBtn.innerHTML = `<span>${getSvgIcon("logout", 16)} Cerrar sesión</span>`;
            sidebarAuth.replaceWith(logoutSideBtn);
        } else {
            const loginSideLink = document.createElement("a");
            loginSideLink.href = loginRedirectHref;
            loginSideLink.className =
                "profile-nav-btn js-sidebar-auth-action";
            loginSideLink.innerHTML = `<span>${getSvgIcon("user", 16)} Iniciar sesión</span>`;
            sidebarAuth.replaceWith(loginSideLink);
        }
    }
}

function renderSessionUserInfo() {
    const user = getCurrentUser();
    if (!user) return;

    const firstName = getFirstName(user.nombre);
    const initial = getUserInitial(user.nombre);
    const page = getCurrentPageName();

    document.querySelectorAll(".profile-avatar").forEach((avatar) => {
        avatar.setAttribute("role", "img");
        avatar.setAttribute("aria-label", `Avatar de ${user.nombre}`);
        avatar.innerHTML = `<span class="profile-avatar-initial" aria-hidden="true">${initial}</span>`;
    });

    if (page === "perfil.html" || page === "pedidos.html") {
        const userInfo = document.querySelector(".profile-user-info");
        if (userInfo) {
            const h1 = userInfo.querySelector("h1");
            const paragraphs = userInfo.querySelectorAll("p");
            if (h1) h1.textContent = `¡Hola, ${firstName}!`;
            if (paragraphs[0]) paragraphs[0].textContent = user.email;
            if (paragraphs[1])
                paragraphs[1].textContent = formatMemberSince(user.creado);
        }
    }

    if (page === "perfil.html") {
        document.title = `Mi Perfil — Shamakito | Espacio de ${firstName}`;
        const editableFields = document.querySelectorAll(
            "#datos .js-editable-field",
        );
        if (editableFields[0]) editableFields[0].textContent = user.nombre;
        if (editableFields[1]) editableFields[1].textContent = user.email;
    }
}

/* ==========================================================================
   MOBILE & TABLET DRAWER + GLOBAL DELEGATION
   ========================================================================== */
function initNavigation() {
    updateCartBadges();
    updateFavBadges();
    renderSessionHeader();

    const header = document.querySelector(".site-header");
    if (header) {
        window.addEventListener("scroll", () => {
            header.classList.toggle("scrolled", window.scrollY > 10);
        });
    }

    const backdrop = document.getElementById("mobileDrawerBackdrop");
    const drawer = document.getElementById("mobileDrawer");
    const openBtns = document.querySelectorAll(".js-open-drawer");
    const closeBtn = document.getElementById("closeDrawerBtn");

    function toggleDrawer(open) {
        if (!drawer || !backdrop) return;
        drawer.classList.toggle("open", open);
        backdrop.classList.toggle("open", open);
    }

    openBtns.forEach((btn) =>
        btn.addEventListener("click", () => toggleDrawer(true)),
    );
    if (closeBtn) closeBtn.addEventListener("click", () => toggleDrawer(false));
    if (backdrop) backdrop.addEventListener("click", () => toggleDrawer(false));

    // Delegate Add-to-Cart and Heart Wishlist buttons globally
    document.addEventListener("click", (e) => {
        const addBtn = e.target.closest(".js-add-to-cart");
        if (addBtn) {
            e.preventDefault();
            const id = addBtn.getAttribute("data-id") || "caja-de-encaje";
            addToCart(id, 1);
        }

        const favBtn = e.target.closest(".js-fav-toggle");
        if (favBtn) {
            e.preventDefault();
            const prodId = favBtn.getAttribute("data-id");
            if (prodId) {
                const isAdded = toggleFavoriteId(prodId);
                favBtn.classList.toggle("active", isAdded);
                showToast(
                    isAdded
                        ? "Guardado en tus favoritos"
                        : "Eliminado de favoritos",
                );
                if (typeof window._renderFavoritesPage === "function") {
                    window._renderFavoritesPage();
                }
            } else {
                favBtn.classList.toggle("active");
                const isFav = favBtn.classList.contains("active");
                showToast(
                    isFav
                        ? "Guardado en tus favoritos"
                        : "Eliminado de favoritos",
                );
            }
        }
    });
}

/* ==========================================================================
   CATALOG FILTERING (catalogo.html — Desktop Sidebar + Tablet Pills)
   ========================================================================== */
function initCatalogPage() {
    const catalogGrid = document.getElementById("catalogProductsGrid");
    if (!catalogGrid) return;

    let state = {
        search: "",
        category: "Todos los productos",
        maxPrice: 500,
        age: null,
        rating: null,
        sort: "populares",
    };

    const searchInput = document.getElementById("catalogSearchInput");
    const priceSlider = document.getElementById("priceRangeSlider");
    const maxPriceLabel = document.getElementById("maxPriceDisplay");
    const applyFilterBtn = document.getElementById("applyFilterBtn");
    const clearFiltersBtn = document.getElementById("clearFiltersBtn");
    const sortSelect = document.getElementById("catalogSortSelect");
    const countDisplay = document.getElementById("catalogCountDisplay");
    const mobileFilterToggle = document.getElementById("mobileFilterToggle");
    const filterSidebar = document.getElementById("catalogFilterSidebar");

    const params = new URLSearchParams(window.location.search);
    const urlCat = params.get("categoria");
    if (urlCat) {
        state.category = urlCat;
        document.querySelectorAll(".js-cat-filter").forEach((btn) => {
            btn.classList.toggle(
                "active",
                btn.getAttribute("data-cat") === urlCat,
            );
        });
    }

    function renderCatalog() {
        const favs = getFavorites();
        let filtered = SHAMAKITO_PRODUCTS.filter((p) => {
            if (
                state.category !== "Todos los productos" &&
                p.category !== state.category
            ) {
                return false;
            }
            if (p.price > state.maxPrice) return false;
            if (state.age && p.age !== state.age) return false;
            if (state.rating && p.rating < state.rating) return false;
            if (
                state.search &&
                !p.title.toLowerCase().includes(state.search.toLowerCase())
            ) {
                return false;
            }
            return true;
        });

        if (state.sort === "precio-asc") {
            filtered.sort((a, b) => a.price - b.price);
        } else if (state.sort === "precio-desc") {
            filtered.sort((a, b) => b.price - a.price);
        } else if (state.sort === "valoracion") {
            filtered.sort((a, b) => b.rating - a.rating);
        }

        if (countDisplay) {
            if (filtered.length === SHAMAKITO_PRODUCTS.length) {
                countDisplay.innerHTML = `Mostrando <strong>24 de 48</strong> productos`;
            } else {
                countDisplay.innerHTML = `Mostrando <strong>${filtered.length} de ${SHAMAKITO_PRODUCTS.length}</strong> productos`;
            }
        }

        if (filtered.length === 0) {
            catalogGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 48px 20px; background: var(--surface-card); border-radius: 22px; border: 1px solid var(--border-warm);">
          <h3 style="font-size: 22px; margin-bottom: 8px;">No encontramos juguetes con esos filtros</h3>
          <p style="color: var(--text-secondary); margin-bottom: 18px;">Prueba limpiando los filtros para explorar toda nuestra colección Montessori.</p>
          <button type="button" class="btn btn-cta js-reset-inline">Ver todos los productos</button>
        </div>
      `;
            const inlineReset = catalogGrid.querySelector(".js-reset-inline");
            if (inlineReset)
                inlineReset.addEventListener("click", resetFilters);
            return;
        }

        catalogGrid.innerHTML = filtered
            .map((p) => {
                const isFav = favs.includes(p.id);
                return `
        <article class="product-card">
          <div class="product-thumb-wrap">
            ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ""}
            <button type="button" class="fav-btn js-fav-toggle ${isFav ? "active" : ""}" data-id="${p.id}" aria-label="Guardar ${p.title} en favoritos">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
            </button>
            <a href="${p.url}">
              <img src="${p.image}" alt="${p.title}" loading="lazy">
            </a>
          </div>
          <div class="product-body">
            <span class="product-cat">${p.category}</span>
            <h3 class="product-title"><a href="${p.url}">${p.title}</a></h3>
            <div class="product-rating">
              <span class="stars">★ ★ ★ ★</span>
              <span>(${p.ratingLabel})</span>
            </div>
            <div class="product-footer">
              <span class="product-price">S/.${p.price.toFixed(2)}</span>
              <a href="${p.url}" class="btn btn-cta btn-sm">Ver producto</a>
            </div>
          </div>
        </article>
      `;
            })
            .join("");
    }

    function resetFilters() {
        state = {
            search: "",
            category: "Todos los productos",
            maxPrice: 500,
            age: null,
            rating: null,
            sort: "populares",
        };
        if (searchInput) searchInput.value = "";
        if (priceSlider) priceSlider.value = 500;
        if (maxPriceLabel) maxPriceLabel.textContent = "S/.500";
        document
            .querySelectorAll(".js-cat-filter")
            .forEach((b, idx) => b.classList.toggle("active", idx === 0));
        document
            .querySelectorAll(".js-age-filter")
            .forEach((b) => b.classList.remove("active"));
        document
            .querySelectorAll(".js-rating-filter")
            .forEach((b) => b.classList.remove("active"));
        renderCatalog();
    }

    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            state.search = e.target.value;
            renderCatalog();
        });
    }

    document.querySelectorAll(".js-cat-filter").forEach((btn) => {
        btn.addEventListener("click", () => {
            document
                .querySelectorAll(".js-cat-filter")
                .forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            state.category = btn.getAttribute("data-cat");
            renderCatalog();
        });
    });

    if (priceSlider) {
        priceSlider.addEventListener("input", (e) => {
            const val = Number(e.target.value);
            if (maxPriceLabel) maxPriceLabel.textContent = `S/.${val}`;
        });
    }

    if (applyFilterBtn && priceSlider) {
        applyFilterBtn.addEventListener("click", () => {
            state.maxPrice = Number(priceSlider.value);
            renderCatalog();
            showToast("Filtro aplicado");
        });
    }

    document.querySelectorAll(".js-age-filter").forEach((btn) => {
        btn.addEventListener("click", () => {
            const age = btn.getAttribute("data-age");
            if (state.age === age) {
                state.age = null;
                btn.classList.remove("active");
            } else {
                document
                    .querySelectorAll(".js-age-filter")
                    .forEach((b) => b.classList.remove("active"));
                state.age = age;
                btn.classList.add("active");
            }
            renderCatalog();
        });
    });

    document.querySelectorAll(".js-rating-filter").forEach((btn) => {
        btn.addEventListener("click", () => {
            const r = Number(btn.getAttribute("data-rating"));
            if (state.rating === r) {
                state.rating = null;
                btn.classList.remove("active");
            } else {
                document
                    .querySelectorAll(".js-rating-filter")
                    .forEach((b) => b.classList.remove("active"));
                state.rating = r;
                btn.classList.add("active");
            }
            renderCatalog();
        });
    });

    if (sortSelect) {
        sortSelect.addEventListener("change", (e) => {
            state.sort = e.target.value;
            renderCatalog();
        });
    }

    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener("click", () => {
            resetFilters();
            showToast("Filtros restablecidos");
        });
    }

    if (mobileFilterToggle && filterSidebar) {
        mobileFilterToggle.addEventListener("click", () => {
            filterSidebar.classList.toggle("open");
        });
    }

    // Tablet horizontal quick filter pills (Matches Tablet_Tablet_Catalog.pdf)
    document.querySelectorAll(".js-tablet-pill").forEach((pill) => {
        pill.addEventListener("click", () => {
            if (filterSidebar) {
                filterSidebar.classList.toggle("open");
                const targetFocus = pill.getAttribute("data-focus");
                if (targetFocus === "search" && searchInput) {
                    setTimeout(() => searchInput.focus(), 100);
                }
            }
        });
    });

    renderCatalog();
}

/* ==========================================================================
   PRODUCT DETAIL PAGE (producto.html — Supports all 9 Catalog Products + SUMAS)
   ========================================================================== */
function initProductDetailPage() {
    const detailContainer = document.getElementById("productDetailSection");
    if (!detailContainer) return;

    const params = new URLSearchParams(window.location.search);
    const prodId = params.get("id") || "caja-de-encaje";
    const product =
        SHAMAKITO_PRODUCTS.find((p) => p.id === prodId) ||
        SHAMAKITO_PRODUCTS[0];

    const mainImg = document.getElementById("detailMainImage");
    const titleEl = document.getElementById("detailTitle");
    const priceEl = document.getElementById("detailPrice");
    const breadcrumbEl = document.getElementById("detailBreadcrumbName");
    const catTagEl = document.getElementById("detailCategoryTag");
    const descEl = document.getElementById("detailDescription");
    const matEl = document.getElementById("detailMaterialSpec");
    const dimEl = document.getElementById("detailDimensionSpec");
    const ageEl = document.getElementById("detailAgeSpec");
    const purposeTitleEl = document.getElementById("detailPurposeTitle");
    const purposeTextEl = document.getElementById("detailPurposeText");
    const purposeImgEl = document.getElementById("detailPurposeImg");
    const qtyValEl = document.getElementById("detailQtyValue");
    const totalPriceEl = document.getElementById("detailTotalPrice");
    const minusBtn = document.getElementById("detailQtyMinus");
    const plusBtn = document.getElementById("detailQtyPlus");
    const addCartBtn = document.getElementById("detailAddToCartBtn");
    const buyNowBtn = document.getElementById("detailBuyNowBtn");

    let qty = 1;
    const unitPrice = product.price;

    // Populate product details dynamically
    document.title = `${product.title} — Shamakito | Tienda Montessori`;
    if (titleEl) titleEl.textContent = product.title;
    if (priceEl) priceEl.textContent = `S/.${product.price.toFixed(2)}`;
    if (breadcrumbEl) breadcrumbEl.textContent = product.title;
    if (catTagEl) catTagEl.textContent = product.category;
    if (descEl && product.description) descEl.textContent = product.description;
    if (matEl && product.material) matEl.textContent = product.material;
    if (dimEl && product.dimensions) dimEl.textContent = product.dimensions;
    if (ageEl && product.age) ageEl.textContent = product.age;
    if (purposeTitleEl && product.purposeTitle)
        purposeTitleEl.textContent = product.purposeTitle;
    if (purposeTextEl && product.purposeText)
        purposeTextEl.textContent = product.purposeText;
    if (purposeImgEl) purposeImgEl.src = product.image;
    if (mainImg) {
        mainImg.src = product.image;
        mainImg.alt = product.title;
    }

    // Set data-id on favorite buttons
    const favs = getFavorites();
    detailContainer.querySelectorAll(".js-detail-fav").forEach((btn) => {
        btn.setAttribute("data-id", product.id);
        btn.classList.toggle("active", favs.includes(product.id));
    });

    // Update gallery thumbnails
    const altImages = [
        product.image,
        "assets/img/hero-home.jpg",
        "assets/img/proposito-home.jpg",
        "assets/img/hero-catalogo.jpg",
    ];
    document.querySelectorAll(".js-thumb-btn").forEach((btn, index) => {
        const imgSrc =
            prodId === "caja-de-encaje"
                ? product.image
                : altImages[index] || product.image;
        btn.setAttribute("data-src", imgSrc);
        const img = btn.querySelector("img");
        if (img) img.src = imgSrc;
    });

    function updateQtyUI() {
        if (qtyValEl) qtyValEl.textContent = qty;
        if (totalPriceEl)
            totalPriceEl.textContent = `S/. ${(unitPrice * qty).toFixed(0)}`;
    }

    updateQtyUI();

    if (minusBtn) {
        minusBtn.addEventListener("click", () => {
            if (qty > 1) {
                qty--;
                updateQtyUI();
            }
        });
    }

    if (plusBtn) {
        plusBtn.addEventListener("click", () => {
            if (qty < 12) {
                qty++;
                updateQtyUI();
            }
        });
    }

    if (addCartBtn) {
        addCartBtn.addEventListener("click", () => {
            addToCart(product.id, qty);
        });
    }

    if (buyNowBtn) {
        buyNowBtn.addEventListener("click", () => {
            addToCart(product.id, qty);
            if (!isLoggedIn()) {
                openAuthGateModal("checkout.html");
            } else {
                navigateWithTransition("checkout.html");
            }
        });
    }

    const thumbBtns = document.querySelectorAll(".js-thumb-btn");
    thumbBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            thumbBtns.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            const src = btn.getAttribute("data-src");
            if (mainImg && src) {
                mainImg.src = src;
            }
        });
    });
}

/* ==========================================================================
   CART PAGE (carrito.html)
   ========================================================================== */
function initCartPage() {
    const cartListEl = document.getElementById("cartItemsList");
    if (!cartListEl) return;

    const subtotalEl = document.getElementById("summarySubtotal");
    const discountRow = document.getElementById("summaryDiscountRow");
    const discountCodeEl = document.getElementById("summaryDiscountCode");
    const discountValEl = document.getElementById("summaryDiscountVal");
    const totalEl = document.getElementById("summaryTotal");
    const countSubEl = document.getElementById("summaryItemsCount");
    const heroCountEl = document.getElementById("cartHeroCount");
    const emptyCartBtn = document.getElementById("emptyCartBtn");
    const couponInput = document.getElementById("couponInput");
    const applyCouponBtn = document.getElementById("applyCouponBtn");
    const shippingFill = document.getElementById("shippingProgressBar");
    const shippingStatus = document.getElementById("shippingStatusText");
    const checkoutBtn = document.getElementById("checkoutBtn");

    function renderCart() {
        const cart = getCart();
        const coupon = getCoupon();

        if (cart.length === 0) {
            cartListEl.innerHTML = `
        <div style="text-align: center; padding: 48px 24px; background: var(--surface-card); border-radius: 22px; border: 1px solid var(--border-warm);">
          <h3 style="font-size: 22px; margin-bottom: 8px;">Tu carrito está vacío</h3>
          <p style="color: var(--text-secondary); margin-bottom: 20px;">Explora nuestros juguetes Montessori y mobiliario infantil.</p>
          <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
            <a href="catalogo.html" class="btn btn-cta">Explorar catálogo</a>
            <button type="button" class="btn btn-outline js-restore-demo-cart">Restaurar selección Shamakito</button>
          </div>
        </div>
      `;
            const restoreBtn = cartListEl.querySelector(
                ".js-restore-demo-cart",
            );
            if (restoreBtn) {
                restoreBtn.addEventListener("click", () => {
                    saveCart([...DEFAULT_CART]);
                    setCoupon("SHAMAKITO10");
                    renderCart();
                });
            }
        } else {
            cartListEl.innerHTML = cart
                .map((item) => {
                    const p =
                        SHAMAKITO_PRODUCTS.find(
                            (prod) => prod.id === item.id,
                        ) || SHAMAKITO_PRODUCTS[0];
                    const itemSub = p.price * item.qty;
                    return `
          <article class="cart-item-card" data-id="${p.id}">
            <a href="${p.url}" class="cart-item-img">
              <img src="${p.image}" alt="${p.title}">
            </a>
            <div class="cart-item-info">
              <small>${p.category}</small>
              <h3><a href="${p.url}">${p.title}</a></h3>
              <div class="cart-item-tags">
                <span class="age-mini-pill">${p.age}</span>
                <span style="color: #15803D; font-weight: 600; display: inline-flex; align-items: center; gap: 5px;"><span class="stock-dot"></span> En stock</span>
              </div>
              <div class="cart-unit-price">S/. ${p.price.toFixed(2)}</div>
            </div>
            <div class="cart-item-qty">
              <small>CANTIDAD</small>
              <div class="qty-stepper">
                <button type="button" class="qty-btn js-cart-minus" data-id="${p.id}" aria-label="Disminuir">−</button>
                <span class="qty-val">${item.qty}</span>
                <button type="button" class="qty-btn plus js-cart-plus" data-id="${p.id}" aria-label="Aumentar">+</button>
              </div>
            </div>
            <div class="cart-item-subtotal">
              <small>SUBTOTAL</small>
              <strong>S/. ${itemSub.toFixed(2)}</strong>
              <button type="button" class="remove-item-btn js-cart-remove" data-id="${p.id}">
                <svg class="icon-svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                <span>Eliminar</span>
              </button>
            </div>
          </article>
        `;
                })
                .join("");
        }

        const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);
        const subtotal = cart.reduce((acc, item) => {
            const p = SHAMAKITO_PRODUCTS.find((prod) => prod.id === item.id);
            return acc + (p ? p.price * item.qty : 0);
        }, 0);

        const discount = coupon === "SHAMAKITO10" ? subtotal * 0.1 : 0;
        const finalTotal = Math.max(0, subtotal - discount);

        if (subtotalEl) subtotalEl.textContent = `S/. ${subtotal.toFixed(2)}`;
        if (discountRow) {
            discountRow.style.display = discount > 0 ? "flex" : "none";
            if (discountCodeEl)
                discountCodeEl.textContent = `Descuento ${coupon}`;
            if (discountValEl)
                discountValEl.textContent = `− S/. ${discount.toFixed(2)}`;
        }
        if (totalEl) totalEl.textContent = `S/. ${finalTotal.toFixed(2)}`;
        if (countSubEl)
            countSubEl.textContent = `${totalItems} producto${totalItems === 1 ? "" : "s"} en tu carrito`;
        if (heroCountEl)
            heroCountEl.textContent = `${totalItems} producto${totalItems === 1 ? "" : "s"} listos para seguir aprendiendo y jugando.`;

        const pct = Math.min(100, Math.round((subtotal / 100) * 100));
        if (shippingFill) shippingFill.style.width = `${pct}%`;
        if (shippingStatus) {
            shippingStatus.innerHTML =
                subtotal >= 100
                    ? `<svg class="icon-svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg> <span>Beneficio desbloqueado</span>`
                    : `Te faltan S/. ${(100 - subtotal).toFixed(2)} para envío gratis`;
        }
    }

    cartListEl.addEventListener("click", (e) => {
        const minus = e.target.closest(".js-cart-minus");
        const plus = e.target.closest(".js-cart-plus");
        const remove = e.target.closest(".js-cart-remove");

        if (minus) {
            const id = minus.getAttribute("data-id");
            const cart = getCart();
            const item = cart.find((i) => i.id === id);
            if (item && item.qty > 1) {
                item.qty--;
                saveCart(cart);
                renderCart();
            }
        } else if (plus) {
            const id = plus.getAttribute("data-id");
            const cart = getCart();
            const item = cart.find((i) => i.id === id);
            if (item) {
                item.qty++;
                saveCart(cart);
                renderCart();
            }
        } else if (remove) {
            const id = remove.getAttribute("data-id");
            const cart = getCart().filter((i) => i.id !== id);
            saveCart(cart);
            renderCart();
            showToast("Producto eliminado del carrito");
        }
    });

    if (emptyCartBtn) {
        emptyCartBtn.addEventListener("click", () => {
            saveCart([]);
            renderCart();
            showToast("Carrito vaciado");
        });
    }

    if (applyCouponBtn && couponInput) {
        applyCouponBtn.addEventListener("click", () => {
            const code =
                couponInput.value.trim().toUpperCase() || "SHAMAKITO10";
            if (code === "SHAMAKITO10") {
                setCoupon("SHAMAKITO10");
                renderCart();
                showToast("Cupón SHAMAKITO10 aplicado (10% dcto.)");
            } else {
                showToast("Prueba con el cupón SHAMAKITO10");
            }
        });
    }

    if (checkoutBtn) {
        checkoutBtn.addEventListener("click", () => {
            if (!isLoggedIn()) {
                openAuthGateModal("checkout.html");
            } else {
                navigateWithTransition("checkout.html");
            }
        });
    }

    renderCart();
}

/* ==========================================================================
   CHECKOUT & SAVED ADDRESS SELECTOR (checkout.html, direcciones.html, design-system.html)
   ========================================================================== */
function initCollapsibleAddressBoxes() {
    document.querySelectorAll(".js-address-box").forEach((box) => {
        const trigger = box.querySelector(".js-address-trigger");
        const stateCaption = box.querySelector(".js-address-state-caption");
        const titleEl = box.querySelector(".js-address-title");
        const subEl = box.querySelector(".js-address-sub");
        const customForm = box.querySelector(".js-custom-address-form");

        if (trigger) {
            trigger.addEventListener("click", () => {
                const isOpen = box.classList.toggle("open");
                trigger.setAttribute(
                    "aria-expanded",
                    isOpen ? "true" : "false",
                );
                if (stateCaption) {
                    stateCaption.textContent = isOpen
                        ? stateCaption.dataset.captionOpen ||
                          "Dirección de envío"
                        : stateCaption.dataset.captionClosed ||
                          "Dirección de envío";
                }
            });
        }

        if (box.getAttribute("data-managed") === "checkout") {
            return;
        }

        box.querySelectorAll(".js-address-option").forEach((opt) => {
            opt.addEventListener("click", () => {
                const isNew = opt.classList.contains("add-new");
                if (isNew) {
                    if (customForm) {
                        customForm.style.display =
                            customForm.style.display === "none"
                                ? "grid"
                                : "none";
                    }
                    showToast("Ingresa los datos de la nueva dirección");
                    return;
                }
                box.querySelectorAll(".js-address-option").forEach((b) =>
                    b.classList.remove("selected"),
                );
                opt.classList.add("selected");
                const label = opt.getAttribute("data-label") || "Casa";
                const addr =
                    opt.getAttribute("data-address") ||
                    "Av. Los Álamos 123, dpto. 201 · Miraflores, Lima";
                if (titleEl) titleEl.textContent = label;
                if (subEl) subEl.textContent = addr;
                showToast(`Dirección seleccionada: ${label}`);
            });
        });
    });

    // Shipping / Selector radio cards
    document.querySelectorAll(".js-selector-group").forEach((group) => {
        group.querySelectorAll(".js-selector-card").forEach((card) => {
            card.addEventListener("click", () => {
                if (card.classList.contains("disabled")) return;
                group
                    .querySelectorAll(".js-selector-card")
                    .forEach((c) => c.classList.remove("selected"));
                card.classList.add("selected");
            });
        });
    });
}

function initLiveFormValidation() {
    document.querySelectorAll(".js-live-email-card").forEach((card) => {
        const input = card.querySelector('input[type="email"]');
        const stateLabel = card.querySelector(".js-field-state-label");
        const validPill = card.querySelector(".js-valid-pill");
        const errorMsg = card.querySelector(".js-error-msg");

        if (!input) return;

        function evaluateEmail(focused) {
            const val = input.value.trim();
            const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);

            card.classList.remove(
                "state-focus",
                "state-success",
                "state-error",
            );

            if (!val) {
                if (focused) {
                    card.classList.add("state-focus");
                    if (stateLabel) stateLabel.textContent = "Focus";
                } else {
                    if (stateLabel) stateLabel.textContent = "Default";
                }
                if (validPill) validPill.style.display = "none";
                if (errorMsg) errorMsg.style.display = "none";
                return;
            }

            if (isValid) {
                card.classList.add("state-success");
                if (stateLabel) stateLabel.textContent = "Success";
                if (validPill) validPill.style.display = "inline-flex";
                if (errorMsg) errorMsg.style.display = "none";
            } else {
                card.classList.add("state-error");
                if (stateLabel) stateLabel.textContent = "Error";
                if (validPill) validPill.style.display = "none";
                if (errorMsg) errorMsg.style.display = "block";
            }
        }

        input.addEventListener("focus", () => {
            card.classList.add("state-focus");
            if (stateLabel) stateLabel.textContent = "Focus";
        });

        input.addEventListener("input", () => evaluateEmail(true));
        input.addEventListener("blur", () => evaluateEmail(false));

        // Quick state switcher buttons (if present)
        const wrapper = card.closest(".js-validation-demo-section") || document;
        wrapper.querySelectorAll(".js-set-email-state").forEach((btn) => {
            btn.addEventListener("click", () => {
                const mode = btn.getAttribute("data-state");
                card.classList.remove(
                    "state-focus",
                    "state-success",
                    "state-error",
                );
                if (mode === "default") {
                    input.value = "nombre@correo.com";
                    if (stateLabel) stateLabel.textContent = "Default";
                    if (validPill) validPill.style.display = "none";
                    if (errorMsg) errorMsg.style.display = "none";
                } else if (mode === "focus") {
                    input.value = "fabricio@shamakito.pe";
                    card.classList.add("state-focus");
                    if (stateLabel) stateLabel.textContent = "Focus";
                    if (validPill) validPill.style.display = "none";
                    if (errorMsg) errorMsg.style.display = "none";
                    input.focus();
                } else if (mode === "success") {
                    input.value = "fabricio@shamakito.pe";
                    card.classList.add("state-success");
                    if (stateLabel) stateLabel.textContent = "Success";
                    if (validPill) validPill.style.display = "inline-flex";
                    if (errorMsg) errorMsg.style.display = "none";
                } else if (mode === "error") {
                    input.value = "fabricio@correo";
                    card.classList.add("state-error");
                    if (stateLabel) stateLabel.textContent = "Error";
                    if (validPill) validPill.style.display = "none";
                    if (errorMsg) errorMsg.style.display = "block";
                }
            });
        });
    });
}

function initCheckoutPage() {
    const confirmBtn = document.getElementById("confirmOrderPrimaryBtn");
    if (!confirmBtn) return;

    const user = getCurrentUser();
    if (!user) return;

    const checkoutItemsContainer = document.getElementById("checkoutItemsList");
    const checkoutSubtotalEl = document.getElementById("checkoutSubtotal");
    const checkoutShippingLabelEl = document.getElementById("checkoutShippingLabel");
    const checkoutShippingValEl = document.getElementById("checkoutShippingVal");
    const checkoutDiscountRow = document.getElementById("checkoutDiscountRow");
    const checkoutDiscountLabelEl = document.getElementById("checkoutDiscountLabel");
    const checkoutDiscountEl = document.getElementById("checkoutDiscount");
    const checkoutTotalEl = document.getElementById("checkoutTotal");

    const addressBox = document.getElementById("checkoutCollapsibleAddressBox");
    const addressOptionList = document.getElementById("checkoutAddressOptionList");
    const newAddressForm = document.getElementById("checkoutNewAddressForm");
    const addrEtiquetaInput = document.getElementById("addrEtiqueta");
    const addrDireccionInput = document.getElementById("addrDireccion");
    const addrDistritoInput = document.getElementById("addrDistrito");
    const addrReferenciaInput = document.getElementById("addrReferencia");
    const addrSaveCheckbox = document.getElementById("addrSaveCheckbox");

    const emailInput = document.getElementById("checkoutEmailInput");
    const nameInput = document.getElementById("checkoutNameInput");
    const nameErrorEl = document.getElementById("checkoutNameError");
    const shippingGroup = document.getElementById("checkoutShippingGroup");
    const shippingDomicilioSub = document.getElementById("shippingDomicilioSub");
    const paymentGroup = document.getElementById("checkoutPaymentGroup");
    const paymentCardNote = document.getElementById("checkoutPaymentCardNote");

    const cart = getCart();
    const coupon = getCoupon();

    // 1. Contact prefill from current session user
    if (emailInput) {
        emailInput.value = user.email || "";
        emailInput.dispatchEvent(new Event("blur"));
    }
    if (nameInput) {
        nameInput.value = user.nombre || "";
    }

    // 2. Cart items & empty state (without fallback default product)
    let subtotal = 0;
    let discount = 0;
    let shippingMethod = "domicilio";
    let paymentMethod = "Yape / Plin";

    if (cart.length === 0) {
        if (checkoutItemsContainer) {
            checkoutItemsContainer.innerHTML = renderEmptyStateMarkup({
                icon: "bag",
                title: "Tu carrito está vacío",
                text: "Agrega productos Montessori antes de finalizar tu compra.",
                ctaLabel: "Ir al catálogo",
                ctaHref: "catalogo.html",
            });
        }
        confirmBtn.disabled = true;
        confirmBtn.classList.add("is-disabled");
    } else {
        if (checkoutItemsContainer) {
            checkoutItemsContainer.innerHTML = cart
                .map((item) => {
                    const p = SHAMAKITO_PRODUCTS.find((prod) => prod.id === item.id);
                    if (!p) return "";
                    subtotal += p.price * item.qty;
                    return `
                        <article class="demo-order-item-card">
                            <div class="demo-order-thumb">
                                <img src="${p.image}" alt="${p.title}">
                            </div>
                            <div class="demo-order-info">
                                <h4>${p.title}</h4>
                                <p>Cantidad: ${item.qty}</p>
                            </div>
                            <div class="demo-order-price">S/ ${(p.price * item.qty).toFixed(2)}</div>
                        </article>
                    `;
                })
                .join("");
        } else {
            subtotal = cart.reduce((acc, item) => {
                const p = SHAMAKITO_PRODUCTS.find((prod) => prod.id === item.id);
                return acc + (p ? p.price * item.qty : 0);
            }, 0);
        }
        discount = coupon === "SHAMAKITO10" ? subtotal * 0.1 : 0;
    }

    function updateCheckoutTotals() {
        const isEmpty = cart.length === 0;
        const domicilioCost = !isEmpty && subtotal < 100 ? 10 : 0;
        const envio = isEmpty ? 0 : shippingMethod === "recojo" ? 0 : domicilioCost;
        const total = isEmpty ? 0 : Math.max(0, subtotal - discount + envio);

        if (shippingDomicilioSub) {
            shippingDomicilioSub.textContent =
                subtotal >= 100
                    ? "S/ 0.00 (Gratis) · Lima 1–2 días, provincias 3–5 días"
                    : "S/ 10.00 · Lima 1–2 días, provincias 3–5 días";
        }

        if (checkoutSubtotalEl) {
            checkoutSubtotalEl.textContent = `S/ ${subtotal.toFixed(2)}`;
        }
        if (checkoutShippingLabelEl) {
            checkoutShippingLabelEl.textContent =
                shippingMethod === "recojo" ? "Recojo en tienda" : "Envío a domicilio";
        }
        if (checkoutShippingValEl) {
            checkoutShippingValEl.textContent =
                envio === 0 ? "S/ 0.00 (GRATIS)" : `S/ ${envio.toFixed(2)}`;
            const shippingRow = checkoutShippingValEl.closest(".summary-row");
            if (shippingRow) {
                shippingRow.classList.toggle("free", envio === 0);
            }
        }
        if (checkoutDiscountRow) {
            checkoutDiscountRow.style.display = !isEmpty && discount > 0 ? "flex" : "none";
            if (checkoutDiscountLabelEl) {
                checkoutDiscountLabelEl.textContent = `Descuento ${coupon}`;
            }
            if (checkoutDiscountEl) {
                checkoutDiscountEl.textContent = `− S/ ${discount.toFixed(2)}`;
            }
        }
        if (checkoutTotalEl) {
            checkoutTotalEl.textContent = `S/ ${total.toFixed(2)}`;
        }
    }

    updateCheckoutTotals();

    // 3. Address selector for current user
    const addresses = Array.isArray(user.direcciones) ? user.direcciones : [];
    let selectedAddress =
        addresses.find((a) => a && a.principal) || addresses[0] || null;
    let usingCustomAddress = addresses.length === 0;

    function updateTriggerDisplay(addr) {
        if (!addressBox || !addr) return;
        const titleEl = addressBox.querySelector(".js-address-title");
        const subEl = addressBox.querySelector(".js-address-sub");
        if (titleEl) titleEl.textContent = addr.etiqueta || "Dirección";
        if (subEl) subEl.textContent = `${addr.direccion} · ${addr.distrito}`;
    }

    if (addresses.length > 0 && addressBox && addressOptionList) {
        addressBox.hidden = false;
        if (newAddressForm) newAddressForm.hidden = true;
        updateTriggerDisplay(selectedAddress);

        const optionsMarkup = addresses
            .map((addr) => {
                const isSelected = selectedAddress && selectedAddress.id === addr.id;
                const fullAddr = `${addr.direccion} · ${addr.distrito}`;
                return `
                    <button
                        type="button"
                        class="address-option-item js-address-option ${isSelected ? "selected" : ""}"
                        data-address-id="${addr.id}"
                    >
                        <span>
                            ${isSelected ? getSvgIcon("check", 14) : getSvgIcon("building", 15)}
                            <span>${addr.etiqueta} · ${fullAddr}</span>
                        </span>
                        ${
                            addr.principal
                                ? `<span class="cat-pill-tag">Principal</span>`
                                : `<span class="address-choose-label">Elegir</span>`
                        }
                    </button>
                `;
            })
            .join("");

        addressOptionList.innerHTML =
            optionsMarkup +
            `
            <button type="button" class="address-option-item add-new js-address-option" data-address-new="true">
                <span>+ Usar otra dirección</span>
                <span class="address-new-label">Ingresar nueva</span>
            </button>
        `;

        addressOptionList.addEventListener("click", (e) => {
            const opt = e.target.closest(".js-address-option");
            if (!opt) return;

            addressOptionList
                .querySelectorAll(".js-address-option")
                .forEach((b) => b.classList.remove("selected"));
            opt.classList.add("selected");

            if (opt.dataset.addressNew === "true") {
                usingCustomAddress = true;
                if (newAddressForm) newAddressForm.hidden = false;
                if (addrEtiquetaInput) addrEtiquetaInput.focus();
                return;
            }

            const found = addresses.find((a) => a.id === opt.dataset.addressId);
            if (found) {
                selectedAddress = found;
                usingCustomAddress = false;
                if (newAddressForm) newAddressForm.hidden = true;
                updateTriggerDisplay(found);
                showToast(`Dirección seleccionada: ${found.etiqueta}`);
            }
        });
    } else if (addressBox && newAddressForm) {
        addressBox.hidden = true;
        newAddressForm.hidden = false;
        usingCustomAddress = true;
    }

    // 4. Shipping & payment selectors
    if (shippingGroup) {
        shippingGroup.addEventListener("click", (e) => {
            const card = e.target.closest(".js-selector-card");
            if (!card || card.classList.contains("disabled")) return;
            shippingMethod = card.getAttribute("data-shipping") || "domicilio";
            updateCheckoutTotals();
        });
    }

    if (paymentGroup) {
        paymentGroup.addEventListener("click", (e) => {
            const card = e.target.closest(".js-selector-card");
            if (!card || card.classList.contains("disabled")) return;
            paymentMethod = card.getAttribute("data-payment") || "Yape / Plin";
            if (paymentCardNote) {
                paymentCardNote.hidden = paymentMethod !== "Tarjeta Visa / MC";
            }
        });
    }

    // Live clear errors on custom address inputs and name input
    const requiredAddressFields = [
        { input: addrEtiquetaInput, msg: "Ingresa una etiqueta (ej. Casa u Oficina)." },
        { input: addrDireccionInput, msg: "Ingresa la dirección exacta." },
        { input: addrDistritoInput, msg: "Ingresa el distrito y ciudad." },
        { input: addrReferenciaInput, msg: "Ingresa una referencia de entrega." },
    ];

    function setFieldValidity(inputEl, errorMessage) {
        if (!inputEl) return true;
        const card = inputEl.closest(".shk-field-card");
        const errEl = card ? card.querySelector(".shk-error-msg") : null;
        const ok = Boolean(inputEl.value.trim());
        if (card) {
            card.classList.remove("state-focus", "state-success", "state-error");
            card.classList.add(ok ? "state-success" : "state-error");
        }
        inputEl.setAttribute("aria-invalid", ok ? "false" : "true");
        if (errEl) {
            errEl.textContent = ok ? "" : errorMessage;
            errEl.hidden = ok;
        }
        return ok;
    }

    requiredAddressFields.forEach(({ input, msg }) => {
        if (!input) return;
        input.addEventListener("input", () => {
            if (input.value.trim()) setFieldValidity(input, msg);
        });
        input.addEventListener("blur", () => {
            if (usingCustomAddress && shippingMethod === "domicilio") {
                setFieldValidity(input, msg);
            }
        });
    });

    if (nameInput) {
        nameInput.addEventListener("input", () => {
            if (nameInput.value.trim() && nameErrorEl) {
                nameErrorEl.hidden = true;
                nameInput.setAttribute("aria-invalid", "false");
                nameInput.closest(".shk-field-card")?.classList.remove("state-error");
            }
        });
    }

    // 5. Confirm order
    confirmBtn.addEventListener("click", () => {
        if (confirmBtn.disabled || confirmBtn.classList.contains("is-loading")) {
            return;
        }
        if (cart.length === 0) return;

        // Validate email
        const emailVal = emailInput ? emailInput.value.trim() : "";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
            if (emailInput) {
                emailInput.dispatchEvent(new Event("blur"));
                emailInput.focus();
            }
            showToast("Verifica tu correo electrónico de contacto");
            return;
        }

        // Validate name
        const nameVal = nameInput ? nameInput.value.trim() : "";
        if (!nameVal) {
            if (nameErrorEl) {
                nameErrorEl.textContent = "Ingresa el nombre completo del titular.";
                nameErrorEl.hidden = false;
            }
            if (nameInput) {
                nameInput.setAttribute("aria-invalid", "true");
                nameInput.closest(".shk-field-card")?.classList.add("state-error");
                nameInput.focus();
            }
            return;
        }

        // Validate address when delivering to home with custom address form
        let finalAddressText = "Recojo en tienda · Taller Miraflores, Lima";
        let finalDistrito = "Miraflores, Lima";

        if (shippingMethod === "domicilio") {
            if (usingCustomAddress) {
                let firstInvalid = null;
                requiredAddressFields.forEach(({ input, msg }) => {
                    const ok = setFieldValidity(input, msg);
                    if (!ok && !firstInvalid) firstInvalid = input;
                });
                if (firstInvalid) {
                    firstInvalid.focus();
                    showToast("Completa los datos de tu dirección de envío");
                    return;
                }
                const etq = addrEtiquetaInput.value.trim();
                const dir = addrDireccionInput.value.trim();
                const dist = addrDistritoInput.value.trim();
                const ref = addrReferenciaInput.value.trim();
                finalAddressText = `${etq} · ${dir} · ${dist}`;
                finalDistrito = dist;

                if (addrSaveCheckbox && addrSaveCheckbox.checked) {
                    const users = getUsers();
                    const uIdx = users.findIndex((u) => u && u.id === user.id);
                    if (uIdx >= 0) {
                        const existingDirs = Array.isArray(users[uIdx].direcciones)
                            ? users[uIdx].direcciones
                            : [];
                        existingDirs.push({
                            id: `dir-${Date.now()}`,
                            etiqueta: etq,
                            direccion: dir,
                            distrito: dist,
                            referencia: ref,
                            principal: existingDirs.length === 0,
                        });
                        users[uIdx].direcciones = existingDirs;
                        saveUsers(users);
                    }
                }
            } else if (selectedAddress) {
                finalAddressText = `${selectedAddress.etiqueta} · ${selectedAddress.direccion} · ${selectedAddress.distrito}`;
                finalDistrito = selectedAddress.distrito || "Lima";
            }
        }

        const envio = shippingMethod === "recojo" ? 0 : subtotal < 100 ? 10 : 0;
        const total = Math.max(0, subtotal - discount + envio);
        const nowIso = new Date().toISOString();
        const codigo = getNextOrderCode();

        const orderItems = cart
            .map((item) => {
                const p = SHAMAKITO_PRODUCTS.find((prod) => prod.id === item.id);
                if (!p) return null;
                return { id: p.id, qty: item.qty, precio: p.price };
            })
            .filter(Boolean);

        const newOrder = {
            codigo,
            userId: user.id,
            fecha: nowIso,
            items: orderItems,
            subtotal,
            descuento: discount,
            cupon: discount > 0 ? coupon : null,
            envio,
            total,
            direccion: finalAddressText,
            distrito: finalDistrito,
            metodoEnvio:
                shippingMethod === "recojo"
                    ? "Recojo en tienda"
                    : "Envío a domicilio",
            metodoPago: paymentMethod,
            estado: "preparacion",
            historial: [{ estado: "preparacion", fecha: nowIso }],
        };

        const orders = getOrders();
        orders.unshift(newOrder);
        saveOrders(orders);
        saveCart([]);

        confirmBtn.disabled = true;
        confirmBtn.classList.add("is-loading");
        confirmBtn.setAttribute("aria-busy", "true");
        confirmBtn.innerHTML = `<span class="btn-spinner" aria-hidden="true"></span> <span>Confirmando pedido...</span>`;

        setTimeout(() => {
            navigateWithTransition(
                `pedido-confirmado.html?codigo=${encodeURIComponent(codigo)}`,
            );
        }, 750);
    });
}

/* ==========================================================================
   ORDER CONFIRMED PAGE (pedido-confirmado.html — FASE 2)
   ========================================================================== */
function initOrderConfirmedPage() {
    const container = document.getElementById("orderConfirmedContainer");
    if (!container) return;

    const user = getCurrentUser();
    if (!user) return;

    const params = new URLSearchParams(window.location.search);
    const code = (params.get("codigo") || "").trim();
    const order = getOrders().find(
        (o) => o && o.codigo === code && o.userId === user.id,
    );

    if (!order) {
        container.innerHTML = `
            <div class="container" style="padding: 56px 28px;">
                <section class="order-confirmed-card order-confirmed-not-found">
                    <div class="shk-empty-icon-circle">${getSvgIcon("alertCircle", 28)}</div>
                    <h1>No encontramos ese pedido</h1>
                    <p>El comprobante solicitado no existe o no pertenece a tu cuenta actual.</p>
                    <div class="order-confirmed-actions">
                        <a href="pedidos.html" class="btn btn-cta">Ver mis pedidos</a>
                        <a href="catalogo.html" class="btn btn-outline">Seguir comprando</a>
                    </div>
                </section>
            </div>
        `;
        return;
    }

    const firstName = getFirstName(user.nombre);
    const itemsHtml = (order.items || [])
        .map((item) => {
            const p = SHAMAKITO_PRODUCTS.find((prod) => prod.id === item.id);
            const title = p ? p.title : item.id;
            const image = p ? p.image : "assets/img/prod-caja-encaje.jpg";
            const unitPrice = Number(item.precio || (p ? p.price : 0));
            return `
                <article class="demo-order-item-card">
                    <div class="demo-order-thumb">
                        <img src="${image}" alt="${title}">
                    </div>
                    <div class="demo-order-info">
                        <h4>${title}</h4>
                        <p>Cantidad: ${item.qty} · Unitario S/ ${unitPrice.toFixed(2)}</p>
                    </div>
                    <div class="demo-order-price">S/ ${(unitPrice * item.qty).toFixed(2)}</div>
                </article>
            `;
        })
        .join("");

    container.innerHTML = `
        <div class="container" style="padding-bottom: 64px;">
            <nav class="breadcrumb-bar" aria-label="Migas de pan">
                <ol class="breadcrumb-list">
                    <li><a href="index.html">Inicio</a></li>
                    <li>/</li>
                    <li><a href="pedidos.html">Mis pedidos</a></li>
                    <li>/</li>
                    <li class="breadcrumb-current">Pedido #${order.codigo}</li>
                </ol>
            </nav>

            <section class="order-confirmed-card">
                <div class="order-confirmed-header">
                    <div class="order-confirmed-check-circle">${getSvgIcon("checkCircle", 34)}</div>
                    <span class="order-confirmed-code-badge">Pedido #${order.codigo}</span>
                    <h1>¡Gracias por tu compra, ${firstName}!</h1>
                    <p>Registramos tu pedido y enviamos el detalle a <strong>${user.email}</strong>.</p>
                </div>

                <div class="order-confirmed-meta-grid">
                    <div class="order-confirmed-meta-box">
                        <small>Entrega estimada</small>
                        <strong>${getEstimatedDeliveryText(order)}</strong>
                    </div>
                    <div class="order-confirmed-meta-box">
                        <small>${order.metodoEnvio}</small>
                        <strong>${order.direccion}</strong>
                    </div>
                    <div class="order-confirmed-meta-box">
                        <small>Medio de pago</small>
                        <strong>${order.metodoPago}</strong>
                    </div>
                </div>

                <div class="order-confirmed-layout">
                    <div class="order-confirmed-items">
                        <h2>Resumen de productos</h2>
                        <div class="order-confirmed-items-list">${itemsHtml}</div>
                    </div>

                    <aside class="cart-summary-card">
                        <div class="summary-header">
                            <span class="summary-icon">${getSvgIcon("orders", 17)}</span>
                            <div>
                                <h3>Detalle del pago</h3>
                                <p>${formatOrderDate(order.fecha)}</p>
                            </div>
                        </div>

                        <div class="summary-rows">
                            <div class="summary-row">
                                <span>Subtotal</span>
                                <strong>S/ ${Number(order.subtotal).toFixed(2)}</strong>
                            </div>
                            ${
                                order.descuento > 0
                                    ? `<div class="summary-row discount">
                                           <span>Descuento ${order.cupon || ""}</span>
                                           <strong>− S/ ${Number(order.descuento).toFixed(2)}</strong>
                                       </div>`
                                    : ""
                            }
                            <div class="summary-row ${order.envio === 0 ? "free" : ""}">
                                <span>${order.metodoEnvio}</span>
                                <strong>${order.envio === 0 ? "S/ 0.00 (GRATIS)" : `S/ ${Number(order.envio).toFixed(2)}`}</strong>
                            </div>
                        </div>

                        <div class="summary-total-row">
                            <div>
                                <strong>Total pagado</strong>
                                <small>Comprobante #${order.codigo}</small>
                            </div>
                            <div class="summary-total-price">S/ ${Number(order.total).toFixed(2)}</div>
                        </div>

                        <div class="order-confirmed-actions">
                            <a href="pedidos.html?nuevo=${encodeURIComponent(order.codigo)}" class="btn btn-cta" style="width: 100%;">Ver mis pedidos</a>
                            <a href="catalogo.html" class="btn btn-outline" style="width: 100%;">Seguir comprando</a>
                        </div>
                    </aside>
                </div>
            </section>
        </div>
    `;
}

/* ==========================================================================
   MIS PEDIDOS PAGE (pedidos.html — FASE 2: Datos reales en localStorage)
   ========================================================================== */
function initOrdersPage() {
    const ordersContainer = document.getElementById("ordersPageContainer");
    const ordersListContainer = document.getElementById("ordersListContainer");
    if (!ordersContainer || !ordersListContainer) return;

    const user = getCurrentUser();
    if (!user) return;

    const filterPills = ordersContainer.querySelectorAll(".js-order-filter-pill");
    const searchInput = document.getElementById("ordersSearchInput");
    const countEl = document.getElementById("ordersResultCount");
    const kpiPrepEl = document.getElementById("kpiPreparacionCount");
    const kpiPrepSubEl = document.getElementById("kpiPreparacionSub");
    const kpiEnvEl = document.getElementById("kpiEnviadosCount");
    const kpiEnvSubEl = document.getElementById("kpiEnviadosSub");
    const kpiEntEl = document.getElementById("kpiEntregadosCount");
    const kpiEntSubEl = document.getElementById("kpiEntregadosSub");
    const newBanner = document.getElementById("ordersNewBanner");
    const newBannerText = document.getElementById("ordersNewBannerText");
    const newBannerLink = document.getElementById("ordersNewBannerLink");

    const params = new URLSearchParams(window.location.search);
    const highlightedCode = (params.get("nuevo") || "").trim();

    let activeFilter = "todos";
    let searchQuery = "";
    let hasScrolledToNew = false;

    function getStatusMeta(status) {
        const map = {
            preparacion: { label: "En preparación", pillClass: "received" },
            enviados: { label: "En camino", pillClass: "in-transit" },
            entregados: { label: "Entregado", pillClass: "delivered" },
            cancelados: { label: "Cancelado", pillClass: "cancelled" },
        };
        return map[status] || map.preparacion;
    }

    function buildTimelineMarkup(order) {
        const hist = Array.isArray(order.historial) ? order.historial : [];
        const findDate = (st) => {
            const found = hist.find((h) => h && h.estado === st);
            return found ? formatOrderDate(found.fecha) : "";
        };

        if (order.estado === "cancelados") {
            return `
                <div class="order-timeline js-order-timeline">
                    <div class="timeline-step done">
                        <strong>1. Pedido recibido</strong>
                        <span>${findDate("preparacion") || formatOrderDate(order.fecha)}</span>
                    </div>
                    <div class="timeline-step cancelled">
                        <strong>2. Pedido cancelado</strong>
                        <span>${findDate("cancelados") || "Cancelado por el cliente"}</span>
                    </div>
                </div>
            `;
        }

        const prepDone = true;
        const sentDone = order.estado === "enviados" || order.estado === "entregados";
        const delivDone = order.estado === "entregados";
        const envioLabel =
            order.envio === 0 ? "Gratis" : `S/ ${Number(order.envio).toFixed(2)}`;

        return `
            <div class="order-timeline js-order-timeline">
                <div class="timeline-step done">
                    <strong>1. Pedido recibido</strong>
                    <span>${formatOrderDate(order.fecha)}</span>
                </div>
                <div class="timeline-step ${prepDone ? "done" : ""}">
                    <strong>2. En preparación</strong>
                    <span>Control de calidad madera</span>
                </div>
                <div class="timeline-step ${sentDone ? "done" : ""}">
                    <strong>3. ${order.metodoEnvio === "Recojo en tienda" ? "Listo para recojo" : "En camino"}</strong>
                    <span>${findDate("enviados") || `${order.metodoEnvio} (${envioLabel})`}</span>
                </div>
                <div class="timeline-step ${delivDone ? "done" : ""}">
                    <strong>4. Entregado</strong>
                    <span>${findDate("entregados") || order.distrito || "Lima"}</span>
                </div>
            </div>
        `;
    }

    function filterOrders() {
        const cards = ordersListContainer.querySelectorAll(".js-order-card");
        let visibleCount = 0;
        cards.forEach((card) => {
            const status = card.getAttribute("data-status") || "";
            const text = card.textContent.toLowerCase();
            const matchesStatus =
                activeFilter === "todos" || status === activeFilter;
            const matchesSearch =
                !searchQuery || text.includes(searchQuery.toLowerCase());

            if (matchesStatus && matchesSearch) {
                card.style.display = "flex";
                visibleCount++;
            } else {
                card.style.display = "none";
            }
        });

        if (countEl) {
            countEl.textContent = `${visibleCount} resultado${visibleCount === 1 ? "" : "s"}`;
        }
    }

    function renderOrders() {
        const userOrders = getOrders()
            .filter((o) => o && o.userId === user.id)
            .sort((a, b) => new Date(b.fecha) - new Date(a.fecha));

        const prepOrders = userOrders.filter((o) => o.estado === "preparacion");
        const sentOrders = userOrders.filter((o) => o.estado === "enviados");
        const delivOrders = userOrders.filter((o) => o.estado === "entregados");

        if (kpiPrepEl) kpiPrepEl.textContent = String(prepOrders.length);
        if (kpiPrepSubEl) {
            kpiPrepSubEl.textContent =
                prepOrders.length > 0
                    ? `Pedido #${prepOrders[0].codigo}`
                    : "Sin pedidos pendientes";
        }
        if (kpiEnvEl) kpiEnvEl.textContent = String(sentOrders.length);
        if (kpiEnvSubEl) {
            kpiEnvSubEl.textContent =
                sentOrders.length > 0
                    ? `En ruta · ${sentOrders[0].distrito || "Lima"}`
                    : "Ninguno en tránsito";
        }
        if (kpiEntEl) kpiEntEl.textContent = String(delivOrders.length);
        if (kpiEntSubEl) {
            kpiEntSubEl.textContent =
                delivOrders.length > 0 ? "Recibidos conforme" : "Aún sin entregas";
        }

        const matchedNewOrder = highlightedCode
            ? userOrders.find((o) => o.codigo === highlightedCode)
            : null;
        if (newBanner) {
            if (matchedNewOrder) {
                newBanner.hidden = false;
                if (newBannerText) {
                    newBannerText.innerHTML = `El pedido <strong>#${matchedNewOrder.codigo}</strong> fue registrado correctamente.`;
                }
                if (newBannerLink) {
                    newBannerLink.href = `pedido-confirmado.html?codigo=${encodeURIComponent(matchedNewOrder.codigo)}`;
                }
            } else {
                newBanner.hidden = true;
            }
        }

        if (userOrders.length === 0) {
            ordersListContainer.innerHTML = renderEmptyStateMarkup({
                icon: "orders",
                title: "Aún no tienes pedidos",
                text: "Cuando realices tu primera compra Montessori podrás seguir cada etapa aquí.",
                ctaLabel: "Explorar productos",
                ctaHref: "catalogo.html",
            });
            if (countEl) countEl.textContent = "0 resultados";
            return;
        }

        ordersListContainer.innerHTML = userOrders
            .map((order, idx) => {
                const items = Array.isArray(order.items) ? order.items : [];
                const firstItem = items[0];
                const firstProduct = firstItem
                    ? SHAMAKITO_PRODUCTS.find((p) => p.id === firstItem.id)
                    : null;
                const thumbImg = firstProduct
                    ? firstProduct.image
                    : "assets/img/prod-caja-encaje.jpg";
                const thumbAlt = firstProduct ? firstProduct.title : "Pedido Shamakito";
                const summaryNames = items
                    .map((item) => {
                        const p = SHAMAKITO_PRODUCTS.find((prod) => prod.id === item.id);
                        return `${p ? p.title : item.id} (×${item.qty})`;
                    })
                    .join(" · ");

                const statusMeta = getStatusMeta(order.estado);
                const isNew = Boolean(
                    highlightedCode && order.codigo === highlightedCode,
                );
                const showTimelineOpen = isNew || idx === 0;

                return `
                    <article
                        class="order-detail-card js-order-card ${isNew ? "highlighted" : ""}"
                        data-status="${order.estado}"
                        data-order-code="${order.codigo}"
                    >
                        <div class="order-detail-top">
                            <div style="display: flex; align-items: center; gap: 14px;">
                                <div class="order-thumb" style="width: 68px; height: 58px;">
                                    <img src="${thumbImg}" alt="${thumbAlt}">
                                </div>
                                <div>
                                    <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                                        <strong style="font-family: var(--font-heading); font-size: 17px;">#${order.codigo}</strong>
                                        <span class="order-status-pill ${statusMeta.pillClass}">${statusMeta.label}</span>
                                    </div>
                                    <p style="font-size: 13px; color: var(--text-secondary); margin-top: 2px;">
                                        ${summaryNames}
                                    </p>
                                    <small style="font-size: 12px; color: var(--text-muted); display: inline-flex; align-items: center; gap: 4px; flex-wrap: wrap;">
                                        ${getSvgIcon("pin", 14)}
                                        <span>${formatOrderDate(order.fecha)} · ${order.direccion} · ${order.metodoPago}</span>
                                    </small>
                                </div>
                            </div>

                            <div style="text-align: right;">
                                <small style="display: block; font-size: 11px; color: var(--text-muted); font-family: var(--font-heading);">TOTAL</small>
                                <strong style="font-family: var(--font-heading); font-size: 20px;">S/ ${Number(order.total).toFixed(2)}</strong>
                                <div class="order-card-actions">
                                    <button
                                        type="button"
                                        class="cat-link-pill js-toggle-timeline"
                                        aria-expanded="${showTimelineOpen ? "true" : "false"}"
                                    >
                                        <span>${showTimelineOpen ? "Ocultar seguimiento" : "Ver seguimiento"}</span>
                                        ${
                                            showTimelineOpen
                                                ? `<svg class="icon-svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="18 15 12 9 6 15"/></svg>`
                                                : getSvgIcon("chevronDown", 14)
                                        }
                                    </button>
                                    ${
                                        order.estado === "preparacion"
                                            ? `<button type="button" class="btn-cancel-order js-cancel-order-btn" data-code="${order.codigo}">Cancelar pedido</button>`
                                            : ""
                                    }
                                </div>
                            </div>
                        </div>

                        <div class="order-timeline-wrap" style="display: ${showTimelineOpen ? "block" : "none"};">
                            ${buildTimelineMarkup(order)}
                        </div>
                    </article>
                `;
            })
            .join("");

        filterOrders();

        if (matchedNewOrder && !hasScrolledToNew) {
            hasScrolledToNew = true;
            const targetCard = ordersListContainer.querySelector(
                `[data-order-code="${matchedNewOrder.codigo}"]`,
            );
            if (targetCard) {
                setTimeout(() => {
                    targetCard.scrollIntoView({ behavior: "smooth", block: "center" });
                }, 120);
            }
        }
    }

    filterPills.forEach((pill) => {
        pill.addEventListener("click", () => {
            filterPills.forEach((p) => p.classList.remove("active"));
            pill.classList.add("active");
            activeFilter = pill.getAttribute("data-filter") || "todos";
            filterOrders();
        });
    });

    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            searchQuery = e.target.value.trim();
            filterOrders();
        });
    }

    ordersListContainer.addEventListener("click", (e) => {
        const toggleBtn = e.target.closest(".js-toggle-timeline");
        if (toggleBtn) {
            const card = toggleBtn.closest(".js-order-card");
            const wrap = card ? card.querySelector(".order-timeline-wrap") : null;
            if (wrap) {
                const isHidden = wrap.style.display === "none";
                wrap.style.display = isHidden ? "block" : "none";
                toggleBtn.setAttribute("aria-expanded", isHidden ? "true" : "false");
                toggleBtn.innerHTML = isHidden
                    ? `<span>Ocultar seguimiento</span> <svg class="icon-svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="18 15 12 9 6 15"/></svg>`
                    : `<span>Ver seguimiento</span> ${getSvgIcon("chevronDown", 14)}`;
            }
            return;
        }

        const cancelBtn = e.target.closest(".js-cancel-order-btn");
        if (cancelBtn) {
            const code = cancelBtn.getAttribute("data-code");
            if (!code) return;
            openCancelOrderModal(code, () => {
                const orders = getOrders();
                const target = orders.find(
                    (o) => o && o.codigo === code && o.userId === user.id,
                );
                if (!target || target.estado !== "preparacion") return;
                target.estado = "cancelados";
                target.historial = Array.isArray(target.historial)
                    ? target.historial
                    : [];
                target.historial.push({
                    estado: "cancelados",
                    fecha: new Date().toISOString(),
                });
                saveOrders(orders);
                renderOrders();
                showToast(`Pedido #${code} cancelado`);
            });
        }
    });

    renderOrders();
}

/* ==========================================================================
   MIS FAVORITOS PAGE (favoritos.html)
   ========================================================================== */
function initFavoritesPage() {
    const favGrid = document.getElementById("favoritesPageGrid");
    if (!favGrid) return;

    const addAllBtn = document.getElementById("addAllFavsToCartBtn");
    const restoreFavsBtn = document.getElementById("restoreDefaultFavsBtn");

    function renderFavorites() {
        const favIds = getFavorites();
        const favProducts = SHAMAKITO_PRODUCTS.filter((p) =>
            favIds.includes(p.id),
        );

        if (favProducts.length === 0) {
            favGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 48px 24px; background: var(--surface-card); border-radius: 22px; border: 1px solid var(--border-warm);">
          <h3 style="font-size: 22px; margin-bottom: 8px;">Aún no tienes productos en tu lista de deseos</h3>
          <p style="color: var(--text-secondary); margin-bottom: 18px;">Pulsa el icono de corazón en cualquier juguete para guardarlo aquí.</p>
          <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
            <a href="catalogo.html" class="btn btn-cta">Explorar catálogo</a>
            <button type="button" class="btn btn-outline js-restore-favs-inline">Restaurar favoritos demostrativos</button>
          </div>
        </div>
      `;
            const inlineBtn = favGrid.querySelector(".js-restore-favs-inline");
            if (inlineBtn) {
                inlineBtn.addEventListener("click", () => {
                    saveFavorites([...DEFAULT_FAVS]);
                    renderFavorites();
                });
            }
            return;
        }

        favGrid.innerHTML = favProducts
            .map(
                (p) => `
      <article class="product-card">
        <div class="product-thumb-wrap">
          ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ""}
          <button type="button" class="fav-btn active js-fav-toggle" data-id="${p.id}" aria-label="Quitar ${p.title} de favoritos">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </button>
          <a href="${p.url}">
            <img src="${p.image}" alt="${p.title}">
          </a>
        </div>
        <div class="product-body">
          <span class="product-cat">${p.category}</span>
          <h3 class="product-title"><a href="${p.url}">${p.title}</a></h3>
          <div class="product-rating">
            <span class="stars">★ ★ ★ ★ ★</span>
            <span>(${p.ratingLabel})</span>
          </div>
          <div class="product-footer">
            <span class="product-price">S/. ${p.price.toFixed(2)}</span>
            <button type="button" class="btn btn-cta btn-sm js-add-to-cart" data-id="${p.id}">+ Carrito</button>
          </div>
        </div>
      </article>
    `,
            )
            .join("");
    }

    window._renderFavoritesPage = renderFavorites;

    if (addAllBtn) {
        addAllBtn.addEventListener("click", () => {
            const favIds = getFavorites();
            favIds.forEach((id) => addToCart(id, 1));
            showToast("Todos tus favoritos fueron agregados al carrito");
        });
    }

    if (restoreFavsBtn) {
        restoreFavsBtn.addEventListener("click", () => {
            saveFavorites([...DEFAULT_FAVS]);
            renderFavorites();
            showToast("Lista de deseos restaurada");
        });
    }

    renderFavorites();
}

/* ==========================================================================
   PROFILE PAGE (perfil.html)
   ========================================================================== */
function initProfilePage() {
    const editBtn = document.getElementById("editProfileBtn");
    if (!editBtn) return;

    let editing = false;
    editBtn.addEventListener("click", () => {
        editing = !editing;
        const fields = document.querySelectorAll(".js-editable-field");
        if (editing) {
            editBtn.innerHTML = `<svg class="icon-svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg> <span>Guardar cambios</span>`;
            fields.forEach((el) => {
                el.setAttribute("contenteditable", "true");
                el.style.outline = "1.5px dashed var(--action-cta)";
                el.style.padding = "2px 6px";
                el.style.borderRadius = "6px";
            });
            fields[0]?.focus();
        } else {
            editBtn.innerHTML = `<svg class="icon-svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg> <span>Editar perfil</span>`;
            fields.forEach((el) => {
                el.removeAttribute("contenteditable");
                el.style.outline = "none";
                el.style.padding = "0";
            });
            showToast("Datos personales actualizados");
        }
    });
}

/* ==========================================================================
   APPLE-STYLE SCROLL CHOREOGRAPHY (index.html)
   ========================================================================== */
function initAppleHomeAnimations() {
    const revealEls = document.querySelectorAll(".apple-reveal");
    if (revealEls.length > 0 && "IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                    }
                });
            },
            { threshold: 0.14, rootMargin: "0px 0px -40px 0px" },
        );
        revealEls.forEach((el) => revealObserver.observe(el));
    } else {
        revealEls.forEach((el) => el.classList.add("is-visible"));
    }

    // Hero Parallax & 3D Tilt Stage
    const heroStage = document.getElementById("appleHeroStage");
    if (heroStage) {
        let ticking = false;
        window.addEventListener(
            "scroll",
            () => {
                if (!ticking) {
                    window.requestAnimationFrame(() => {
                        const progress = Math.min(
                            1,
                            Math.max(0, window.scrollY / 520),
                        );
                        heroStage.style.setProperty(
                            "--hero-scroll",
                            progress.toFixed(3),
                        );
                        ticking = false;
                    });
                    ticking = true;
                }
            },
            { passive: true },
        );

        heroStage.addEventListener("mousemove", (e) => {
            const rect = heroStage.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            heroStage.style.setProperty("--tilt-x", `${(x * 7).toFixed(2)}deg`);
            heroStage.style.setProperty(
                "--tilt-y",
                `${(-y * 7).toFixed(2)}deg`,
            );
        });

        heroStage.addEventListener("mouseleave", () => {
            heroStage.style.setProperty("--tilt-x", "0deg");
            heroStage.style.setProperty("--tilt-y", "0deg");
        });
    }

    // Animated Number Counters on Stats Section
    const counterEls = document.querySelectorAll(".js-apple-counter");
    if (counterEls.length > 0 && "IntersectionObserver" in window) {
        const counterObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (
                        !entry.isIntersecting ||
                        entry.target.dataset.counted === "true"
                    )
                        return;
                    entry.target.dataset.counted = "true";
                    const el = entry.target;
                    const targetVal = parseFloat(
                        el.getAttribute("data-target") || "0",
                    );
                    const suffix = el.getAttribute("data-suffix") || "";
                    const duration = 1200;
                    const startTime = performance.now();

                    function step(now) {
                        const elapsed = now - startTime;
                        const t = Math.min(1, elapsed / duration);
                        // EaseOutExpo
                        const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
                        const current = Math.round(targetVal * eased);
                        el.textContent = `${current}${suffix}`;
                        if (t < 1) {
                            window.requestAnimationFrame(step);
                        } else {
                            el.textContent = `${targetVal}${suffix}`;
                        }
                    }
                    window.requestAnimationFrame(step);
                });
            },
            { threshold: 0.35 },
        );
        counterEls.forEach((el) => counterObserver.observe(el));
    }

    // Apple Scrollytelling Chapters & Sticky Visual Showcase
    const storySteps = document.querySelectorAll(".js-story-step");
    const showcaseSlides = document.querySelectorAll(".js-showcase-slide");
    const showcaseDots = document.querySelectorAll(".js-showcase-dot");
    const captionEl = document.getElementById("appleShowcaseCaptionText");

    function activateStoryStep(idx) {
        storySteps.forEach((step, i) =>
            step.classList.toggle("active", i === idx),
        );
        showcaseSlides.forEach((slide, i) =>
            slide.classList.toggle("active", i === idx),
        );
        showcaseDots.forEach((dot, i) =>
            dot.classList.toggle("active", i === idx),
        );
        const activeStep = storySteps[idx];
        if (captionEl && activeStep) {
            captionEl.textContent =
                activeStep.getAttribute("data-caption") || "";
        }
    }

    if (storySteps.length > 0) {
        storySteps.forEach((step, idx) => {
            step.addEventListener("click", () => activateStoryStep(idx));
            step.addEventListener("mouseenter", () => activateStoryStep(idx));
        });

        if ("IntersectionObserver" in window) {
            const stepObserver = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            const idx = Number(
                                entry.target.getAttribute("data-step-index") ||
                                    0,
                            );
                            activateStoryStep(idx);
                        }
                    });
                },
                { threshold: 0.6, rootMargin: "-15% 0px -25% 0px" },
            );
            storySteps.forEach((step) => stepObserver.observe(step));
        }
    }
}

/* ==========================================================================
   LOGIN REAL (login.html — FASE 1)
   ========================================================================== */
function initLoginPage() {
    const form = document.getElementById("loginForm");
    if (!form) return;

    const emailInput = document.getElementById("loginEmail");
    const passwordInput = document.getElementById("loginPassword");
    const emailCard = document.getElementById("loginEmailCard");
    const passwordCard = document.getElementById("loginPasswordCard");
    const emailValid = document.getElementById("loginEmailValid");
    const emailError = document.getElementById("loginEmailError");
    const passwordError = document.getElementById("loginPasswordError");
    const togglePasswordBtn = document.getElementById("togglePasswordBtn");
    const rememberCheckbox = document.getElementById("loginRemember");
    const formError = document.getElementById("loginFormError");
    const submitBtn = document.getElementById("loginSubmitBtn");

    function clearFormError() {
        if (formError) {
            formError.hidden = true;
            formError.textContent = "";
        }
    }

    function setCardState(card, state) {
        if (!card) return;
        card.classList.remove("state-focus", "state-success", "state-error");
        if (state) card.classList.add(state);
    }

    function validateEmail(forceError) {
        if (!emailInput) return false;
        const val = emailInput.value.trim();
        const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);

        if (!val) {
            if (forceError) {
                setCardState(emailCard, "state-error");
                emailInput.setAttribute("aria-invalid", "true");
                if (emailError) {
                    emailError.textContent = "Ingresa tu correo electrónico.";
                    emailError.hidden = false;
                }
            } else {
                setCardState(
                    emailCard,
                    document.activeElement === emailInput ? "state-focus" : "",
                );
                emailInput.setAttribute("aria-invalid", "false");
                if (emailError) {
                    emailError.textContent = "";
                    emailError.hidden = true;
                }
            }
            if (emailValid) emailValid.hidden = true;
            return false;
        }

        if (isValid) {
            setCardState(emailCard, "state-success");
            emailInput.setAttribute("aria-invalid", "false");
            if (emailValid) emailValid.hidden = false;
            if (emailError) {
                emailError.textContent = "";
                emailError.hidden = true;
            }
            return true;
        }

        setCardState(emailCard, "state-error");
        emailInput.setAttribute("aria-invalid", "true");
        if (emailValid) emailValid.hidden = true;
        if (emailError) {
            emailError.textContent =
                "Ingresa un correo electrónico válido (ej. nombre@correo.com).";
            emailError.hidden = false;
        }
        return false;
    }

    function validatePassword(forceError) {
        if (!passwordInput) return false;
        const val = passwordInput.value;
        const hasValue = val.length > 0;

        if (!hasValue) {
            if (forceError) {
                setCardState(passwordCard, "state-error");
                passwordInput.setAttribute("aria-invalid", "true");
                if (passwordError) {
                    passwordError.textContent = "Ingresa tu contraseña.";
                    passwordError.hidden = false;
                }
            } else {
                setCardState(
                    passwordCard,
                    document.activeElement === passwordInput
                        ? "state-focus"
                        : "",
                );
                passwordInput.setAttribute("aria-invalid", "false");
                if (passwordError) {
                    passwordError.textContent = "";
                    passwordError.hidden = true;
                }
            }
            return false;
        }

        setCardState(passwordCard, "state-success");
        passwordInput.setAttribute("aria-invalid", "false");
        if (passwordError) {
            passwordError.textContent = "";
            passwordError.hidden = true;
        }
        return true;
    }

    if (emailInput) {
        emailInput.addEventListener("focus", () => {
            if (!emailCard.classList.contains("state-error")) {
                setCardState(emailCard, "state-focus");
            }
        });
        emailInput.addEventListener("input", () => {
            clearFormError();
            validateEmail(false);
        });
        emailInput.addEventListener("blur", () => {
            validateEmail(emailInput.value.trim().length > 0);
        });
    }

    if (passwordInput) {
        passwordInput.addEventListener("focus", () => {
            if (!passwordCard.classList.contains("state-error")) {
                setCardState(passwordCard, "state-focus");
            }
        });
        passwordInput.addEventListener("input", () => {
            clearFormError();
            validatePassword(false);
        });
        passwordInput.addEventListener("blur", () => {
            validatePassword(false);
        });
    }

    if (togglePasswordBtn && passwordInput) {
        togglePasswordBtn.addEventListener("click", () => {
            const isHidden = passwordInput.type === "password";
            passwordInput.type = isHidden ? "text" : "password";
            togglePasswordBtn.setAttribute(
                "aria-pressed",
                isHidden ? "true" : "false",
            );
            togglePasswordBtn.setAttribute(
                "aria-label",
                isHidden ? "Ocultar contraseña" : "Mostrar contraseña",
            );
            togglePasswordBtn.innerHTML = getSvgIcon(
                isHidden ? "eyeOff" : "eye",
                18,
            );
        });
    }

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        if (submitBtn && submitBtn.classList.contains("is-loading")) return;

        clearFormError();
        const isEmailOk = validateEmail(true);
        const isPasswordOk = validatePassword(true);

        if (!isEmailOk) {
            if (emailInput) emailInput.focus();
            return;
        }
        if (!isPasswordOk) {
            if (passwordInput) passwordInput.focus();
            return;
        }

        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.classList.add("is-loading");
            submitBtn.setAttribute("aria-busy", "true");
            submitBtn.innerHTML = `<span class="btn-spinner" aria-hidden="true"></span> <span>Iniciando sesión...</span>`;
        }

        setTimeout(() => {
            const user = findUserByEmail(emailInput ? emailInput.value : "");
            const passValue = passwordInput ? passwordInput.value : "";

            if (!user || user.password !== passValue) {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.classList.remove("is-loading");
                    submitBtn.removeAttribute("aria-busy");
                    submitBtn.textContent = "Iniciar sesión";
                }
                setCardState(passwordCard, "");
                if (formError) {
                    formError.textContent = "Correo o contraseña incorrectos";
                    formError.hidden = false;
                }
                return;
            }

            const remember = Boolean(
                rememberCheckbox && rememberCheckbox.checked,
            );
            setSession(user, remember);

            const redirectParam = new URLSearchParams(
                window.location.search,
            ).get("redirect");
            const destination = safeRedirect(redirectParam);
            navigateWithTransition(destination);
        }, 750);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    if (!AUTH_ALLOWED) return;
    initPageTransitions();
    initNavigation();
    consumeFlashToast();
    renderSessionUserInfo();
    initLoginPage();
    initAppleHomeAnimations();
    initCatalogPage();
    initProductDetailPage();
    initCartPage();
    initCollapsibleAddressBoxes();
    initLiveFormValidation();
    initCheckoutPage();
    initOrderConfirmedPage();
    initOrdersPage();
    initFavoritesPage();
    initProfilePage();
});
