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
        edad: ["1–3 años", "3–6 años"],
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
        edad: ["0–1 año", "1–3 años"],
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
        edad: ["1–3 años", "3–6 años", "6+ años"],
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
        edad: ["0–1 año", "1–3 años"],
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
        edad: ["0–1 año", "1–3 años"],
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
        edad: ["3–6 años", "6+ años"],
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
        edad: ["1–3 años", "3–6 años"],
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
        edad: ["1–3 años", "3–6 años"],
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
        edad: ["3–6 años", "6+ años"],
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
    "bienvenida.html",
    "admin.html",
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
    "admin.html",
];

/* Agencias de transporte: Shamakito no tiene flota propia. Despacha con
   agencias externas y comparte el código de seguimiento que ellas entregan. */
const COURIERS = {
    shalom: {
        id: "shalom",
        nombre: "Shalom",
        url: "https://shalom.com.pe/",
        ayuda: "En la web de Shalom entra a «Rastrea tu envío» y escribe este código.",
    },
    olva: {
        id: "olva",
        nombre: "Olva Courier",
        url: "https://www.olvacourier.com/",
        ayuda: "En la web de Olva Courier entra a «Rastrea tu envío» y escribe este código.",
    },
};
const AGENCY_CITIES = [
    "Arequipa",
    "Cajamarca",
    "Chiclayo",
    "Chimbote",
    "Cusco",
    "Huancayo",
    "Ica",
    "Lima",
    "Piura",
    "Trujillo",
];
const SHIPPING_ORIGIN_CITY = "Lima";
const COURIER_SEED_FLAG_KEY = "shamakito_courier_seed_v1";

function getCourier(id) {
    return COURIERS[id] || null;
}

function shkEscape(value) {
    return String(value == null ? "" : value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function isAdminUser(user) {
    return Boolean(user && user.rol === "admin");
}

function isCourierShipping(order) {
    return Boolean(
        order &&
            (order.metodoEnvio === "Recojo en agencia" ||
                order.metodoEnvio === "Envío a domicilio"),
    );
}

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
        const month = date
            .toLocaleDateString("es-PE", { month: "long" })
            .toLowerCase();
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

function seedAdminUser() {
    const users = getUsers();
    const exists = users.some(
        (u) =>
            u &&
            typeof u.email === "string" &&
            u.email.trim().toLowerCase() === "admin@shamakito.pe",
    );
    if (exists) return;
    users.push({
        id: "usr-admin-shamakito",
        nombre: "Equipo Shamakito",
        email: "admin@shamakito.pe",
        // SIMULACIÓN SOLO FRONT: cuenta de administración de prueba.
        password: "Admin1234",
        rol: "admin",
        creado: "2025-01-02T10:00:00.000Z",
        direcciones: [],
        favoritos: [],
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

function mergeVisitorFavoritesToUser(userId) {
    try {
        const raw = localStorage.getItem(FAVS_STORAGE_KEY);
        if (!raw) return;
        const visitorFavs = JSON.parse(raw);
        if (Array.isArray(visitorFavs) && visitorFavs.length > 0) {
            const users = getUsers();
            const idx = users.findIndex((u) => u && u.id === userId);
            if (idx >= 0) {
                const currentFavs = Array.isArray(users[idx].favoritos)
                    ? users[idx].favoritos
                    : [];
                users[idx].favoritos = Array.from(
                    new Set([...currentFavs, ...visitorFavs]),
                );
                saveUsers(users);
            }
        }
        localStorage.removeItem(FAVS_STORAGE_KEY);
    } catch (e) {}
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
    mergeVisitorFavoritesToUser(user.id);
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
        if (page === "admin.html" && !isAdminUser(getCurrentUser())) {
            document.documentElement.style.visibility = "hidden";
            window.location.replace("perfil.html");
            return false;
        }
        document.documentElement.style.visibility = "";
        if (document.body) {
            document.body.classList.remove("auth-guard-pending");
        }
        return true;
    }

    if ((page === "login.html" || page === "registro.html") && isLoggedIn()) {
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

/* Datos de ejemplo del flujo con agencias (se aplican una sola vez). Completa los
   pedidos del cliente demo con su agencia y código, y agrega pedidos de otros
   clientes para que el panel del administrador tenga casos que gestionar. */
function seedCourierDemoData() {
    try {
        if (localStorage.getItem(COURIER_SEED_FLAG_KEY)) return;
    } catch (e) {
        return;
    }
    const orders = getOrders();
    const patch = {
        "SHK-1048": {
            courier: "shalom",
            tracking: {
                codigo: "SHL-60821447",
                registrado: "2026-09-27T10:00:00.000Z",
                eventos: [
                    { fecha: "2026-09-27T10:00:00.000Z", detalle: "Recibido en la agencia de origen · Lima" },
                    { fecha: "2026-09-27T18:30:00.000Z", detalle: "En tránsito hacia Miraflores, Lima" },
                    { fecha: "2026-09-28T09:10:00.000Z", detalle: "En reparto" },
                    { fecha: "2026-09-28T11:20:00.000Z", detalle: "Entregado en el domicilio" },
                ],
            },
        },
        "SHK-1029": {
            courier: "olva",
            tracking: {
                codigo: "OLV-74519306",
                registrado: "2026-09-12T09:15:00.000Z",
                eventos: [
                    { fecha: "2026-09-12T09:15:00.000Z", detalle: "Recibido en la agencia de origen · Lima" },
                    { fecha: "2026-09-12T20:40:00.000Z", detalle: "En tránsito hacia Miraflores, Lima" },
                ],
            },
        },
        "SHK-0984": {
            courier: "olva",
            tracking: {
                codigo: "OLV-71230458",
                registrado: "2026-08-18T11:00:00.000Z",
                eventos: [
                    { fecha: "2026-08-18T11:00:00.000Z", detalle: "Recibido en la agencia de origen · Lima" },
                    { fecha: "2026-08-18T19:00:00.000Z", detalle: "En tránsito hacia Miraflores, Lima" },
                    { fecha: "2026-08-19T09:30:00.000Z", detalle: "En reparto" },
                    { fecha: "2026-08-19T14:40:00.000Z", detalle: "Entregado en el domicilio" },
                ],
            },
        },
    };
    orders.forEach((o) => {
        if (o && patch[o.codigo] && !o.tracking) {
            o.courier = patch[o.codigo].courier;
            o.tracking = patch[o.codigo].tracking;
        }
    });

    const otherCustomers = [
        {
            codigo: "SHK-1063",
            userId: "usr-cliente-maria",
            cliente: { nombre: "María Paredes Ruiz", email: "maria.paredes@correo.pe", telefono: "+51 978 112 450" },
            fecha: "2026-10-03T16:05:00.000Z",
            items: [
                { id: "tablero-de-formas", qty: 1, precio: 95.0 },
                { id: "sonajero", qty: 2, precio: 23.0 },
            ],
            subtotal: 141.0,
            descuento: 0,
            cupon: null,
            envio: 0,
            total: 141.0,
            direccion: "Agencia Shalom · Sucursal por confirmar · Trujillo",
            distrito: "Trujillo",
            metodoEnvio: "Recojo en agencia",
            courier: "shalom",
            agencia: { ciudad: "Trujillo", sucursal: "" },
            dniRecoge: "45871236",
            metodoPago: "Yape / Plin",
            estado: "preparacion",
            historial: [{ estado: "preparacion", fecha: "2026-10-03T16:05:00.000Z" }],
            tracking: null,
        },
        {
            codigo: "SHK-1058",
            userId: "usr-cliente-jose",
            cliente: { nombre: "José Quispe Lozano", email: "jose.quispe@correo.pe", telefono: "+51 945 330 128" },
            fecha: "2026-09-30T10:20:00.000Z",
            items: [{ id: "torre-de-argollas", qty: 1, precio: 85.0 }],
            subtotal: 85.0,
            descuento: 0,
            cupon: null,
            envio: 10,
            total: 95.0,
            direccion: "Casa · Calle San José 845 · Chiclayo, Lambayeque",
            distrito: "Chiclayo, Lambayeque",
            metodoEnvio: "Envío a domicilio",
            courier: "olva",
            metodoPago: "Tarjeta Visa / MC",
            estado: "enviados",
            historial: [
                { estado: "preparacion", fecha: "2026-09-30T10:20:00.000Z" },
                { estado: "enviados", fecha: "2026-10-01T09:00:00.000Z" },
            ],
            tracking: {
                codigo: "OLV-75102284",
                registrado: "2026-10-01T09:00:00.000Z",
                eventos: [
                    { fecha: "2026-10-01T09:00:00.000Z", detalle: "Recibido en la agencia de origen · Lima" },
                ],
            },
        },
    ];
    otherCustomers.forEach((o) => {
        if (!orders.some((x) => x && x.codigo === o.codigo)) orders.push(o);
    });
    saveOrders(orders);
    try {
        localStorage.setItem(COURIER_SEED_FLAG_KEY, "1");
    } catch (e) {}
}

/* Pasos de seguimiento que devuelve la API de cada agencia (simulada). */
function getTrackingSteps(order) {
    const destino =
        (order.agencia && order.agencia.ciudad) || order.distrito || "destino";
    const sucursal =
        order.agencia && order.agencia.sucursal
            ? order.agencia.sucursal
            : `la agencia de ${destino}`;
    if (order.metodoEnvio === "Recojo en agencia") {
        return [
            `Recibido en la agencia de origen · ${SHIPPING_ORIGIN_CITY}`,
            `En tránsito hacia ${destino}`,
            `Disponible para recojo en ${sucursal}`,
            "Recogido por el cliente",
        ];
    }
    return [
        `Recibido en la agencia de origen · ${SHIPPING_ORIGIN_CITY}`,
        `En tránsito hacia ${destino}`,
        "En reparto",
        "Entregado en el domicilio",
    ];
}

function getOrderClient(order) {
    if (order && order.cliente && order.cliente.nombre) return order.cliente;
    const u = getUsers().find((x) => x && order && x.id === order.userId);
    return {
        nombre: u ? u.nombre : "Cliente",
        email: u ? u.email : "",
        telefono: "",
    };
}

/* Bloque que ve el cliente: agencia, código para consultar y últimos movimientos. */
function renderShipmentTrackingMarkup(order) {
    if (!order || !isCourierShipping(order) || order.estado === "cancelados") {
        return "";
    }
    const courier = getCourier(order.courier);
    const tracking = order.tracking;
    if (!tracking || !tracking.codigo) {
        const quien = courier ? courier.nombre : "la agencia";
        return `
            <div class="shipment-box pending">
                <span class="shipment-icon">${getSvgIcon("truck", 18)}</span>
                <div>
                    <strong>Código de seguimiento pendiente</strong>
                    <p>Cuando dejemos tu paquete en ${shkEscape(quien)} aparecerá aquí su código para que lo consultes en su web.</p>
                </div>
            </div>
        `;
    }
    const eventos = Array.isArray(tracking.eventos) ? tracking.eventos.slice().reverse() : [];
    const last = eventos[0];
    return `
        <div class="shipment-box">
            <span class="shipment-icon">${getSvgIcon("truck", 18)}</span>
            <div class="shipment-main">
                <small>Enviado con ${shkEscape(courier ? courier.nombre : "la agencia")}</small>
                <div class="shipment-code-row">
                    <span class="shipment-code" aria-label="Código de seguimiento">${shkEscape(tracking.codigo)}</span>
                    <button type="button" class="cat-link-pill js-copy-tracking" data-code="${shkEscape(tracking.codigo)}">Copiar código</button>
                    ${
                        courier
                            ? `<a class="cat-link-pill shipment-external" href="${courier.url}" target="_blank" rel="noopener noreferrer">Consultar en ${shkEscape(courier.nombre)} <span class="visually-hidden">(se abre en otra pestaña)</span>↗</a>`
                            : ""
                    }
                </div>
                ${courier ? `<p class="shipment-help">${shkEscape(courier.ayuda)}</p>` : ""}
                ${
                    last
                        ? `<p class="shipment-last"><strong>Último movimiento:</strong> ${shkEscape(last.detalle)} · ${formatOrderDate(last.fecha)}</p>`
                        : ""
                }
            </div>
        </div>
    `;
}

function initTrackingCopyButtons() {
    if (window._shkCopyBound) return;
    window._shkCopyBound = true;
    document.addEventListener("click", (e) => {
        const btn = e.target.closest(".js-copy-tracking");
        if (!btn) return;
        const code = btn.getAttribute("data-code") || "";
        const done = () => showToast(`Código ${code} copiado`);
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(code).then(done, done);
        } else {
            done();
        }
    });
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
    if (order.metodoEnvio === "Recojo en agencia") {
        const ciudad = (order.agencia && order.agencia.ciudad) || "";
        const baseA = order.fecha ? new Date(order.fecha) : new Date();
        const safeA = Number.isNaN(baseA.getTime()) ? new Date() : baseA;
        const local = ciudad.toLowerCase() === SHIPPING_ORIGIN_CITY.toLowerCase();
        const minA = formatOrderDate(addBusinessDays(safeA, local ? 1 : 2).toISOString());
        const maxA = formatOrderDate(addBusinessDays(safeA, local ? 2 : 4).toISOString());
        return `En la agencia entre ${minA} y ${maxA}`;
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

function renderEmptyStateMarkup({
    icon = "orders",
    title,
    text,
    ctaLabel,
    ctaHref,
    ctaId,
}) {
    let actionMarkup = "";
    if (ctaLabel && ctaId) {
        actionMarkup = `<button type="button" id="${ctaId}" class="btn btn-cta">${ctaLabel}</button>`;
    } else if (ctaLabel && ctaHref) {
        actionMarkup = `<a href="${ctaHref}" class="btn btn-cta">${ctaLabel}</a>`;
    }
    return `
        <div class="shk-empty-state">
            <div class="shk-empty-icon-circle">${getSvgIcon(icon, 26)}</div>
            <h3>${title}</h3>
            <p>${text}</p>
            ${actionMarkup}
        </div>
    `;
}

seedDemoUser();
seedAdminUser();
seedDemoOrders();
seedCourierDemoData();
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
const CART_MAX_QTY = 12;

function sanitizeCart(list) {
    if (!Array.isArray(list)) return [];
    const merged = [];
    list.forEach((item) => {
        if (!item || !SHAMAKITO_PRODUCTS.some((p) => p.id === item.id)) return;
        const qty = Math.floor(Number(item.qty));
        if (!Number.isFinite(qty) || qty < 1) return;
        const existing = merged.find((i) => i.id === item.id);
        if (existing) existing.qty = Math.min(CART_MAX_QTY, existing.qty + qty);
        else merged.push({ id: item.id, qty: Math.min(CART_MAX_QTY, qty) });
    });
    return merged;
}

const NAME_ALLOWED_RE = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ' .-]+$/;

function getPersonNameError(raw) {
    const val = String(raw || "").trim().replace(/\s+/g, " ");
    if (!val) return "Ingresa tu nombre completo.";
    if (!NAME_ALLOWED_RE.test(val)) return "Usa solo letras y espacios en el nombre.";
    if (val.replace(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ]/g, "").length < 3)
        return "El nombre debe tener al menos 3 letras.";
    if (val.length > 60) return "El nombre no puede pasar de 60 caracteres.";
    return "";
}

function cleanPersonName(raw) {
    return String(raw || "").trim().replace(/\s+/g, " ");
}

// Celular peruano: 9 dígitos que empiezan en 9, con +51 opcional.
function normalizePeruPhone(raw) {
    let digits = String(raw || "").replace(/[\s().-]/g, "");
    if (digits.startsWith("+51")) digits = digits.slice(3);
    else if (digits.startsWith("51") && digits.length === 11) digits = digits.slice(2);
    if (!/^9\d{8}$/.test(digits)) return null;
    return `+51 ${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}`;
}

function getCart() {
    try {
        const raw = localStorage.getItem(CART_STORAGE_KEY);
        if (!raw) return [];
        return sanitizeCart(JSON.parse(raw));
    } catch (e) {
        return [];
    }
}

function saveCart(cart) {
    const clean = sanitizeCart(cart);
    try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(clean));
        if (clean.length === 0) localStorage.removeItem(COUPON_STORAGE_KEY);
    } catch (e) {}
    updateCartBadges();
}

function getCoupon() {
    try {
        const raw = localStorage.getItem(COUPON_STORAGE_KEY);
        return raw || "";
    } catch (e) {
        return "";
    }
}

function setCoupon(code) {
    try {
        localStorage.setItem(COUPON_STORAGE_KEY, code);
    } catch (e) {}
}

function hasUserCompletedAnyOrder(user) {
    if (!user || !user.id) return false;
    return getOrders().some((o) => o && o.userId === user.id);
}

function evaluateCoupon(subtotal, code, user) {
    const normalized = String(code || "").trim().toUpperCase();
    if (normalized === "SHAMAKITO10") {
        return {
            valid: true,
            code: "SHAMAKITO10",
            rate: 0.1,
            amount: subtotal * 0.1,
            message: "Cupón SHAMAKITO10 aplicado (10% dcto.)",
        };
    }
    if (normalized === "BIENVENIDA15") {
        if (!user) {
            return {
                valid: false,
                code: "",
                rate: 0,
                amount: 0,
                message:
                    "Inicia sesión con tu cuenta nueva para usar BIENVENIDA15 en tu primer pedido",
            };
        }
        if (hasUserCompletedAnyOrder(user)) {
            return {
                valid: false,
                code: "",
                rate: 0,
                amount: 0,
                message: "BIENVENIDA15 es válido solo en tu primer pedido",
            };
        }
        return {
            valid: true,
            code: "BIENVENIDA15",
            rate: 0.15,
            amount: subtotal * 0.15,
            message: "Cupón BIENVENIDA15 aplicado (15% dcto. primera compra)",
        };
    }
    return {
        valid: false,
        code: "",
        rate: 0,
        amount: 0,
        message: "Cupón no válido. Prueba con SHAMAKITO10 o BIENVENIDA15",
    };
}

function getFavorites() {
    const user = getCurrentUser();
    if (user) {
        return Array.isArray(user.favoritos) ? [...user.favoritos] : [];
    }
    try {
        const raw = localStorage.getItem(FAVS_STORAGE_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
        return [];
    }
}

function syncFavoriteButtons() {
    const favs = getFavorites();
    document.querySelectorAll(".js-fav-toggle[data-id]").forEach((btn) => {
        const id = btn.getAttribute("data-id");
        btn.classList.toggle("active", Boolean(id && favs.includes(id)));
    });
}

function saveFavorites(favs) {
    const unique = Array.from(new Set(Array.isArray(favs) ? favs : []));
    const user = getCurrentUser();
    if (user) {
        const users = getUsers();
        const idx = users.findIndex((u) => u && u.id === user.id);
        if (idx >= 0) {
            users[idx].favoritos = unique;
            saveUsers(users);
        }
    } else {
        try {
            localStorage.setItem(FAVS_STORAGE_KEY, JSON.stringify(unique));
        } catch (e) {}
    }
    updateFavBadges();
    syncFavoriteButtons();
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
    const prod = SHAMAKITO_PRODUCTS.find((p) => p.id === productId);
    if (!prod) return false;
    const cart = getCart();
    const existing = cart.find((i) => i.id === productId);
    const current = existing ? existing.qty : 0;
    if (current >= CART_MAX_QTY) {
        showToast(`Puedes llevar hasta ${CART_MAX_QTY} unidades de ${prod.title}`);
        return false;
    }
    const added = Math.min(qty, CART_MAX_QTY - current);
    if (existing) existing.qty += added;
    else cart.push({ id: productId, qty: added });
    saveCart(cart);
    showToast(
        added < qty
            ? `Agregamos ${added} y llegaste al máximo de ${CART_MAX_QTY} unidades`
            : `${prod.title} agregado al carrito`,
    );
    return true;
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
        updateFavBadges();
        syncFavoriteButtons();
        if (typeof window._renderFavoritesPage === "function") {
            window._renderFavoritesPage();
        }
        renderSessionUserInfo();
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

            const menuItemsHtml = isAdminUser(user)
                ? `
                    <a href="admin.html" class="user-dropdown-item${currentPage === "admin.html" ? " active" : ""}" role="menuitem">
                        ${getSvgIcon("orders", 15)}
                        <span>Gestión de pedidos</span>
                    </a>
                    <a href="catalogo.html" class="user-dropdown-item" role="menuitem">
                        ${getSvgIcon("bag", 15)}
                        <span>Ver la tienda</span>
                    </a>`
                : `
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
                    </a>`;

            const menuWrap = document.createElement("div");
            menuWrap.className = "user-menu-wrapper js-session-header-slot";
            menuWrap.innerHTML = `
                <button
                    type="button"
                    class="user-pill user-menu-trigger${isAccountPage || currentPage === "admin.html" ? " active" : ""}"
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
${menuItemsHtml}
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
    const page = getCurrentPageName();

    if (!user) {
        if (page === "favoritos.html") {
            document.querySelectorAll(".profile-avatar").forEach((avatar) => {
                avatar.setAttribute("role", "img");
                avatar.setAttribute("aria-label", "Lista de deseos Shamakito");
                avatar.innerHTML = `<span class="profile-avatar-initial" aria-hidden="true">${getSvgIcon("heart", 34)}</span>`;
            });
        }
        return;
    }

    const firstName = getFirstName(user.nombre);
    const initial = getUserInitial(user.nombre);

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

        const userOrdersForPoints = getOrders().filter(
            (o) => o && o.userId === user.id && o.estado !== "cancelados",
        );
        const spentForPoints = userOrdersForPoints.reduce(
            (acc, o) => acc + Number(o.total || 0),
            0,
        );
        const pointsVal = Math.min(800, Math.round(spentForPoints * 0.5));
        const pctVal = Math.min(100, Math.round((pointsVal / 800) * 100));
        const pointsTextEl = document.getElementById("profilePointsText");
        const pointsGoalEl = document.getElementById("profilePointsGoalText");
        const pointsBarEl = document.getElementById("profilePointsBar");
        const pointsPctEl = document.getElementById("profilePointsPct");
        if (pointsTextEl) pointsTextEl.textContent = `${pointsVal} puntos`;
        if (pointsGoalEl) {
            pointsGoalEl.textContent =
                pointsVal >= 800
                    ? "¡Alcanzaste tu cupón de S/ 30 en juguetes Montessori!"
                    : `Te faltan ${800 - pointsVal} puntos para desbloquear un cupón de S/ 30.`;
        }
        if (pointsBarEl) pointsBarEl.style.width = `${pctVal}%`;
        if (pointsPctEl)
            pointsPctEl.textContent = `${pctVal}% del camino completado`;
    }

    if (page === "configuracion.html") {
        const verifiedEmailEl = document.getElementById("configVerifiedEmail");
        if (verifiedEmailEl) verifiedEmailEl.textContent = user.email;
        const notifyEl = document.getElementById("cfgNotifyOrders");
        if (notifyEl) notifyEl.checked = user.recibirAlertas !== false;
    }

    if (page === "perfil.html") {
        document.title = `Mi Perfil — Shamakito | Espacio de ${firstName}`;
        const userOrders = getOrders()
            .filter((o) => o && o.userId === user.id)
            .sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
        const userFavIds = getFavorites();
        const totalSpent = userOrders
            .filter((o) => o.estado !== "cancelados")
            .reduce((acc, o) => acc + Number(o.total || 0), 0);

        const editableFields = document.querySelectorAll(
            "#datos .js-editable-field",
        );
        if (editableFields[0]) editableFields[0].textContent = user.nombre;
        if (editableFields[1]) editableFields[1].textContent = user.email;
        if (editableFields[2]) {
            editableFields[2].textContent =
                user.telefono ||
                (user.esDemo && user.telefono === undefined ? "+51 999 888 777" : "Sin registrar");
        }
        if (editableFields[3]) {
            const dirs = Array.isArray(user.direcciones) ? user.direcciones : [];
            const firstDir = dirs.find((d) => d && d.principal) || dirs[0] || null;
            editableFields[3].textContent = firstDir
                ? firstDir.distrito
                : user.esDemo
                  ? "Lima, Perú"
                  : "Perú";
        }

        const kpiOrdersEl = document.getElementById("profileKpiOrders");
        const kpiOrdersSubEl = document.getElementById("profileKpiOrdersSub");
        const kpiFavsEl = document.getElementById("profileKpiFavs");
        const kpiFavsSubEl = document.getElementById("profileKpiFavsSub");
        const kpiSpentEl = document.getElementById("profileKpiSpent");
        const kpiSpentSubEl = document.getElementById("profileKpiSpentSub");

        if (kpiOrdersEl) kpiOrdersEl.textContent = String(userOrders.length);
        if (kpiOrdersSubEl) {
            kpiOrdersSubEl.textContent =
                userOrders.length > 0
                    ? `Último: #${userOrders[0].codigo}`
                    : "Aún sin compras";
        }
        if (kpiFavsEl) kpiFavsEl.textContent = String(userFavIds.length);
        if (kpiFavsSubEl) {
            kpiFavsSubEl.textContent =
                userFavIds.length > 0
                    ? "Listos para tu carrito"
                    : "Guarda tus preferidos";
        }
        if (kpiSpentEl) {
            kpiSpentEl.textContent = `S/ ${totalSpent.toFixed(2)}`;
        }
        if (kpiSpentSubEl) {
            kpiSpentSubEl.textContent = formatMemberSince(user.creado);
        }

        const points = Math.min(800, Math.round(totalSpent * 0.5));
        const pct = Math.min(100, Math.round((points / 800) * 100));
        const pointsTextEl = document.getElementById("profilePointsText");
        const pointsGoalEl = document.getElementById("profilePointsGoalText");
        const pointsBarEl = document.getElementById("profilePointsBar");
        const pointsPctEl = document.getElementById("profilePointsPct");
        if (pointsTextEl) pointsTextEl.textContent = `${points} puntos`;
        if (pointsGoalEl) {
            pointsGoalEl.textContent =
                points >= 800
                    ? "¡Alcanzaste tu cupón de S/ 30 en juguetes Montessori!"
                    : `Te faltan ${800 - points} puntos para desbloquear un cupón de S/ 30.`;
        }
        if (pointsBarEl) pointsBarEl.style.width = `${pct}%`;
        if (pointsPctEl) pointsPctEl.textContent = `${pct}% del camino completado`;

        const recentList = document.getElementById("profileRecentOrdersList");
        if (recentList) {
            if (userOrders.length === 0) {
                recentList.innerHTML = renderEmptyStateMarkup({
                    icon: "orders",
                    title: "Aún no tienes pedidos",
                    text: "Cuando realices tu primera compra Montessori podrás seguirla aquí.",
                    ctaLabel: "Explorar productos",
                    ctaHref: "catalogo.html",
                });
            } else {
                recentList.innerHTML = userOrders
                    .slice(0, 3)
                    .map((order) => {
                        const firstItem = (order.items || [])[0];
                        const prod = firstItem
                            ? SHAMAKITO_PRODUCTS.find((p) => p.id === firstItem.id)
                            : null;
                        const statusMap = {
                            preparacion: { label: "En preparación", cls: "received" },
                            enviados: { label: "En camino", cls: "in-transit" },
                            entregados: { label: "Entregado", cls: "" },
                            cancelados: { label: "Cancelado", cls: "cancelled" },
                        };
                        const meta = statusMap[order.estado] || statusMap.preparacion;
                        const extraCount = (order.items || []).length - 1;
                        return `
                            <article class="order-row-card">
                                <div class="order-thumb">
                                    <img src="${prod ? prod.image : "assets/img/prod-caja-encaje.jpg"}" alt="${prod ? prod.title : "Pedido"}">
                                </div>
                                <div>
                                    <strong style="font-family: var(--font-heading); font-size: 14px">#${order.codigo}</strong>
                                    <div style="font-size: 12px; color: var(--text-secondary)">
                                        ${prod ? prod.title : "Pedido Montessori"}${extraCount > 0 ? ` + ${extraCount}` : ""}
                                    </div>
                                </div>
                                <div>
                                    <small style="display: block; font-size: 10px; color: var(--text-muted); font-family: var(--font-heading)">FECHA</small>
                                    <strong style="font-family: var(--font-heading); font-size: 12px">${formatOrderDate(order.fecha)}</strong>
                                </div>
                                <span class="order-status-pill ${meta.cls}">${meta.label}</span>
                                <strong style="font-family: var(--font-heading); font-size: 15px">S/ ${Number(order.total).toFixed(2)}</strong>
                                <a href="pedidos.html?nuevo=${encodeURIComponent(order.codigo)}" class="order-arrow-btn" aria-label="Ver pedido #${order.codigo}">
                                    ${getSvgIcon("chevronRight", 15)}
                                </a>
                            </article>
                        `;
                    })
                    .join("");
            }
        }

        const favPreviewGrid = document.getElementById("profileFavoritesPreviewGrid");
        if (favPreviewGrid) {
            const favProducts = SHAMAKITO_PRODUCTS.filter((p) =>
                userFavIds.includes(p.id),
            ).slice(0, 3);
            if (favProducts.length === 0) {
                favPreviewGrid.innerHTML = `<div style="grid-column: 1 / -1;">${renderEmptyStateMarkup({
                    icon: "heart",
                    title: "Aún no tienes favoritos",
                    text: "Guarda tus juguetes preferidos tocando el ícono de corazón.",
                    ctaLabel: "Explorar productos",
                    ctaHref: "catalogo.html",
                })}</div>`;
            } else {
                favPreviewGrid.innerHTML = favProducts
                    .map(
                        (p) => `
                            <article class="product-card">
                                <div class="product-thumb-wrap">
                                    <button type="button" class="fav-btn active js-fav-toggle" data-id="${p.id}" aria-label="Quitar ${p.title} de favoritos">
                                        ${getSvgIcon("heart", 16)}
                                    </button>
                                    <a href="${p.url}">
                                        <img src="${p.image}" alt="${p.title}">
                                    </a>
                                </div>
                                <div class="product-body">
                                    <span class="product-cat">${p.category}</span>
                                    <h3 class="product-title"><a href="${p.url}">${p.title}</a></h3>
                                    <div class="product-footer">
                                        <span class="product-price">S/ ${p.price.toFixed(2)}</span>
                                        <button type="button" class="btn btn-cta btn-sm js-add-to-cart" data-id="${p.id}">+ Carrito</button>
                                    </div>
                                </div>
                            </article>
                        `,
                    )
                    .join("");
            }
        }
    }
}

/* ==========================================================================
   MOBILE & TABLET DRAWER + GLOBAL DELEGATION
   ========================================================================== */
function initNavigation() {
    updateCartBadges();
    updateFavBadges();
    syncFavoriteButtons();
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
    const product = SHAMAKITO_PRODUCTS.find((p) => p.id === prodId);
    if (!product) {
        document.title = "Producto no encontrado — Shamakito | Tienda Montessori";
        detailContainer.innerHTML = `<div style="padding: 56px 0;">${renderEmptyStateMarkup({
            icon: "bag",
            title: "No encontramos este producto",
            text: "Puede que el enlace esté incompleto o que el producto ya no esté disponible.",
            ctaLabel: "Ver el catálogo",
            ctaHref: "catalogo.html",
        })}</div>`;
        return;
    }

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
            if (qty < CART_MAX_QTY) {
                qty++;
                updateQtyUI();
            } else {
                showToast(`Puedes llevar hasta ${CART_MAX_QTY} unidades por producto`);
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
            cartListEl.innerHTML = renderEmptyStateMarkup({
                icon: "bag",
                title: "Tu carrito está vacío",
                text: "Explora nuestros juguetes Montessori y mobiliario infantil.",
                ctaLabel: "Explorar productos",
                ctaHref: "catalogo.html",
            });
        } else {
            cartListEl.innerHTML = cart
                .map((item) => {
                    const p = SHAMAKITO_PRODUCTS.find(
                        (prod) => prod.id === item.id,
                    );
                    if (!p) return "";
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
                <button type="button" class="qty-btn js-cart-minus" data-id="${p.id}" aria-label="Disminuir cantidad de ${p.title}">−</button>
                <span class="qty-val">${item.qty}</span>
                <button type="button" class="qty-btn plus js-cart-plus" data-id="${p.id}" aria-label="Aumentar cantidad de ${p.title}">+</button>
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

        const couponResult = evaluateCoupon(subtotal, coupon, getCurrentUser());
        const discount = couponResult.valid ? couponResult.amount : 0;
        const activeCouponLabel = couponResult.valid ? couponResult.code : "";
        const finalTotal = Math.max(0, subtotal - discount);

        if (couponInput && cart.length === 0) {
            couponInput.value = "";
        } else if (couponInput && coupon && !couponInput.value) {
            couponInput.value = activeCouponLabel;
        }

        if (subtotalEl) subtotalEl.textContent = `S/ ${subtotal.toFixed(2)}`;
        if (discountRow) {
            discountRow.style.display = discount > 0 ? "flex" : "none";
            if (discountCodeEl)
                discountCodeEl.textContent = `Descuento ${activeCouponLabel}`;
            if (discountValEl)
                discountValEl.textContent = `− S/ ${discount.toFixed(2)}`;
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
            if (item && item.qty >= CART_MAX_QTY) {
                showToast(`Puedes llevar hasta ${CART_MAX_QTY} unidades por producto`);
            } else if (item) {
                item.qty++;
                saveCart(cart);
                renderCart();
            }
        } else if (remove) {
            const id = remove.getAttribute("data-id");
            const product = SHAMAKITO_PRODUCTS.find((prod) => prod.id === id);
            const name = product ? product.title : "este producto";
            confirmCartAction({
                title: `¿Quitar ${shkEscape(name)} del carrito?`,
                text: "Puedes volver a agregarlo desde el catálogo cuando quieras.",
                confirmLabel: "Sí, quitar",
                onConfirm: () => {
                    saveCart(getCart().filter((i) => i.id !== id));
                    renderCart();
                    showToast("Producto eliminado del carrito");
                },
            });
        }
    });

    if (emptyCartBtn) {
        emptyCartBtn.addEventListener("click", () => {
            const cart = getCart();
            if (cart.length === 0) return;
            const count = cart.reduce((acc, item) => acc + item.qty, 0);
            confirmCartAction({
                title: "¿Vaciar el carrito?",
                text: `Se quitarán ${count} producto${count === 1 ? "" : "s"}. Esta acción no se puede deshacer.`,
                confirmLabel: "Sí, vaciar",
                onConfirm: () => {
                    saveCart([]);
                    renderCart();
                    showToast("Carrito vaciado");
                },
            });
        });
    }

    function confirmCartAction({ title, text, confirmLabel, onConfirm }) {
        openAccessibleModal({
            id: "confirmCartModal",
            titleId: "confirmCartModalTitle",
            contentHtml: `
                <div class="shk-modal-body">
                    <div class="shk-modal-icon-circle shk-modal-icon-danger">${getSvgIcon("alertCircle", 24)}</div>
                    <h2 id="confirmCartModalTitle" class="shk-modal-title">${title}</h2>
                    <p class="shk-modal-text">${text}</p>
                    <div class="shk-modal-actions shk-modal-actions-row">
                        <button type="button" class="btn btn-outline js-modal-close" data-modal-initial-focus>Conservar</button>
                        <button type="button" class="btn btn-danger-outline js-confirm-cart-action">${confirmLabel}</button>
                    </div>
                </div>
            `,
            onMount: (dialog, closeFn) => {
                dialog.querySelector(".js-confirm-cart-action")?.addEventListener("click", () => {
                    closeFn();
                    onConfirm();
                });
            },
        });
    }

    if (applyCouponBtn && couponInput) {
        applyCouponBtn.addEventListener("click", () => {
            const rawCode = couponInput.value.trim().toUpperCase();
            if (!rawCode) {
                setCoupon("");
                renderCart();
                showToast("Ingresa SHAMAKITO10 o BIENVENIDA15");
                return;
            }
            const evalRes = evaluateCoupon(100, rawCode, getCurrentUser());
            if (evalRes.valid) {
                setCoupon(evalRes.code);
                couponInput.value = evalRes.code;
                renderCart();
                showToast(evalRes.message);
            } else {
                showToast(evalRes.message);
            }
        });
    }

    if (checkoutBtn) {
        checkoutBtn.addEventListener("click", () => {
            if (getCart().length === 0) {
                showToast("Agrega al menos un producto para continuar");
                return;
            }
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
    const shippingAgenciaSub = document.getElementById("shippingAgenciaSub");
    const agencyFields = document.getElementById("checkoutAgencyFields");
    const agencyCitySelect = document.getElementById("agencyCitySelect");
    const agencyCityError = document.getElementById("agencyCityError");
    const agencyBranchInput = document.getElementById("agencyBranchInput");
    const agencyDniInput = document.getElementById("agencyDniInput");
    const agencyDniError = document.getElementById("agencyDniError");
    const addressPanel = addressBox
        ? addressBox.closest(".checkout-panel")
        : newAddressForm
          ? newAddressForm.closest(".checkout-panel")
          : null;

    if (agencyCitySelect && agencyCitySelect.options.length <= 1) {
        AGENCY_CITIES.forEach((city) => {
            const opt = document.createElement("option");
            opt.value = city;
            opt.textContent = city;
            agencyCitySelect.appendChild(opt);
        });
    }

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
    const phoneInput = document.getElementById("checkoutPhoneInput");
    const phoneErrorEl = document.getElementById("checkoutPhoneError");
    if (phoneInput) {
        phoneInput.value =
            user.telefono ||
            (user.esDemo && user.telefono === undefined ? "+51 999 888 777" : "");
        phoneInput.addEventListener("input", () => {
            if (phoneErrorEl && normalizePeruPhone(phoneInput.value)) {
                phoneErrorEl.hidden = true;
                phoneInput.setAttribute("aria-invalid", "false");
                phoneInput.closest(".shk-field-card")?.classList.remove("state-error");
            }
        });
    }

    // 2. Cart items & empty state (without fallback default product)
    let subtotal = 0;
    let discount = 0;
    let appliedCouponCode = "";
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
        const couponRes = evaluateCoupon(subtotal, coupon, user);
        discount = couponRes.valid ? couponRes.amount : 0;
        appliedCouponCode = couponRes.valid ? couponRes.code : "";
    }

    function updateCheckoutTotals() {
        const isEmpty = cart.length === 0;
        const domicilioCost = !isEmpty && subtotal < 100 ? 10 : 0;
        const envio = isEmpty ? 0 : shippingMethod === "recojo" ? 0 : domicilioCost;
        const costText = subtotal >= 100 ? "S/ 0.00 (Gratis)" : "S/ 10.00";
        const total = isEmpty ? 0 : Math.max(0, subtotal - discount + envio);

        if (shippingDomicilioSub) {
            shippingDomicilioSub.textContent = `${costText} · Lo lleva la agencia a tu casa`;
        }
        if (shippingAgenciaSub) {
            shippingAgenciaSub.textContent = `${costText} · Shalom u Olva en tu ciudad`;
        }

        if (checkoutSubtotalEl) {
            checkoutSubtotalEl.textContent = `S/ ${subtotal.toFixed(2)}`;
        }
        if (checkoutShippingLabelEl) {
            checkoutShippingLabelEl.textContent =
                shippingMethod === "recojo"
                    ? "Recojo en tienda"
                    : shippingMethod === "agencia"
                      ? "Recojo en agencia"
                      : "Envío a domicilio";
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
                checkoutDiscountLabelEl.textContent = `Descuento ${appliedCouponCode}`;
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
        const addressPanelTitle = addressBox
            .closest(".checkout-panel")
            ?.querySelector(".checkout-panel-header h2");
        if (addressPanelTitle) addressPanelTitle.textContent = "Dirección de envío";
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
            updateShippingPanels();
            updateCheckoutTotals();
        });
    }

    function updateShippingPanels() {
        if (agencyFields) agencyFields.hidden = shippingMethod !== "agencia";
        if (addressPanel) addressPanel.hidden = shippingMethod !== "domicilio";
    }
    updateShippingPanels();

    function setAgencyError(inputEl, errEl, message) {
        const card = inputEl ? inputEl.closest(".shk-field-card") : null;
        if (card) {
            card.classList.remove("state-focus", "state-success", "state-error");
            card.classList.add(message ? "state-error" : "state-success");
        }
        if (inputEl) inputEl.setAttribute("aria-invalid", message ? "true" : "false");
        if (errEl) {
            errEl.textContent = message || "";
            errEl.hidden = !message;
        }
        return !message;
    }

    function validateAgencyCity() {
        return setAgencyError(
            agencyCitySelect,
            agencyCityError,
            agencyCitySelect && agencyCitySelect.value ? "" : "Elige la ciudad donde recogerás tu pedido.",
        );
    }

    function validateAgencyDni() {
        const val = agencyDniInput ? agencyDniInput.value.trim() : "";
        return setAgencyError(
            agencyDniInput,
            agencyDniError,
            /^\d{8}$/.test(val) ? "" : "Ingresa un DNI de 8 dígitos. La agencia lo pide al entregar.",
        );
    }

    if (agencyCitySelect) agencyCitySelect.addEventListener("change", validateAgencyCity);
    if (agencyDniInput) {
        agencyDniInput.addEventListener("input", () => {
            agencyDniInput.value = agencyDniInput.value.replace(/\D/g, "").slice(0, 8);
            if (agencyDniInput.value.length === 8) validateAgencyDni();
        });
        agencyDniInput.addEventListener("blur", () => {
            if (agencyDniInput.value) validateAgencyDni();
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
            if (!getPersonNameError(nameInput.value) && nameErrorEl) {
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
        const nameVal = nameInput ? cleanPersonName(nameInput.value) : "";
        const nameMsg = getPersonNameError(nameVal);
        if (nameMsg) {
            if (nameErrorEl) {
                nameErrorEl.textContent = nameMsg.replace("tu nombre completo", "el nombre completo del titular");
                nameErrorEl.hidden = false;
            }
            if (nameInput) {
                nameInput.setAttribute("aria-invalid", "true");
                nameInput.closest(".shk-field-card")?.classList.add("state-error");
                nameInput.focus();
            }
            return;
        }

        // Validate phone (la agencia o el repartidor coordinan por celular)
        const phoneVal = phoneInput ? normalizePeruPhone(phoneInput.value) : "";
        if (phoneInput && !phoneVal) {
            if (phoneErrorEl) {
                phoneErrorEl.textContent = phoneInput.value.trim()
                    ? "Ingresa un celular de 9 dígitos que empiece en 9."
                    : "Ingresa un celular para coordinar la entrega.";
                phoneErrorEl.hidden = false;
            }
            phoneInput.setAttribute("aria-invalid", "true");
            phoneInput.closest(".shk-field-card")?.classList.add("state-error");
            phoneInput.focus();
            return;
        }
        if (phoneInput) phoneInput.value = phoneVal;

        // Validate address when delivering to home with custom address form
        let finalAddressText = "Recojo en tienda · Taller Miraflores, Lima";
        let finalDistrito = "Miraflores, Lima";

        let agencyData = null;
        let agencyCourier = null;
        if (shippingMethod === "agencia") {
            const okCity = validateAgencyCity();
            const okDni = validateAgencyDni();
            if (!okCity || !okDni) {
                (okCity ? agencyDniInput : agencyCitySelect)?.focus();
                showToast("Completa los datos para el recojo en agencia");
                return;
            }
            const checkedCourier = document.querySelector('input[name="agencyCourier"]:checked');
            agencyCourier = checkedCourier ? checkedCourier.value : "shalom";
            agencyData = {
                ciudad: agencyCitySelect.value,
                sucursal: agencyBranchInput ? agencyBranchInput.value.trim() : "",
            };
            const courierName = getCourier(agencyCourier)?.nombre || "Agencia";
            finalAddressText = `Agencia ${courierName} · ${agencyData.sucursal || "Sucursal por confirmar"} · ${agencyData.ciudad}`;
            finalDistrito = agencyData.ciudad;
        }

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
            cupon: discount > 0 ? appliedCouponCode : null,
            envio,
            total,
            direccion: finalAddressText,
            distrito: finalDistrito,
            metodoEnvio:
                shippingMethod === "recojo"
                    ? "Recojo en tienda"
                    : shippingMethod === "agencia"
                      ? "Recojo en agencia"
                      : "Envío a domicilio",
            courier: agencyCourier,
            agencia: agencyData,
            dniRecoge: agencyData && agencyDniInput ? agencyDniInput.value.trim() : null,
            cliente: {
                nombre: nameVal,
                email: emailVal,
                telefono: document.getElementById("checkoutPhoneInput")?.value.trim() || "",
            },
            tracking: null,
            metodoPago: paymentMethod,
            estado: "preparacion",
            historial: [{ estado: "preparacion", fecha: nowIso }],
        };

        const orders = getOrders();
        orders.unshift(newOrder);
        saveOrders(orders);
        if (appliedCouponCode === "BIENVENIDA15") {
            setCoupon("");
        }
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
                        <small>${order.metodoEnvio}${order.metodoEnvio === "Recojo en agencia" && order.dniRecoge ? ` · DNI ${shkEscape(order.dniRecoge)}` : ""}</small>
                        <strong>${shkEscape(order.direccion)}</strong>
                    </div>
                    <div class="order-confirmed-meta-box">
                        <small>Medio de pago</small>
                        <strong>${order.metodoPago}</strong>
                    </div>
                </div>

                ${renderShipmentTrackingMarkup(order)}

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
        const courierName = getCourier(order.courier)?.nombre;
        const step3 =
            order.metodoEnvio === "Recojo en tienda"
                ? "Listo para recojo"
                : courierName
                  ? `En camino con ${courierName}`
                  : "En camino";
        const step4 = order.metodoEnvio === "Recojo en agencia" ? "Recogido en agencia" : "Entregado";

        return `
            ${renderShipmentTrackingMarkup(order)}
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
                    <strong>3. ${step3}</strong>
                    <span>${findDate("enviados") || `${order.metodoEnvio} (${envioLabel})`}</span>
                </div>
                <div class="timeline-step ${delivDone ? "done" : ""}">
                    <strong>4. ${step4}</strong>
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

                const statusMeta = { ...getStatusMeta(order.estado) };
                if (order.estado === "enviados" && order.metodoEnvio === "Recojo en tienda") {
                    statusMeta.label = "Listo para recojo";
                }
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
                                        <span>${formatOrderDate(order.fecha)} · ${shkEscape(order.direccion)} · ${order.metodoPago}</span>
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
            favGrid.innerHTML = `<div style="grid-column: 1 / -1;">${renderEmptyStateMarkup({
                icon: "heart",
                title: "Aún no tienes favoritos",
                text: "Guarda tus juguetes preferidos tocando el ícono de corazón.",
                ctaLabel: "Explorar productos",
                ctaHref: "catalogo.html",
            })}</div>`;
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

    const fields = document.querySelectorAll("#datos .js-editable-field");
    const nameEl = fields[0];
    const phoneEl = fields[2];
    if (!nameEl || !phoneEl) return;

    const editIcon = `<svg class="icon-svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>`;
    const saveIcon = `<svg class="icon-svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`;

    let editing = false;
    let editors = [];

    function buildEditor(el, { id, label, value, type, autocomplete, placeholder }) {
        const wrap = document.createElement("div");
        wrap.className = "profile-inline-edit";
        wrap.innerHTML = `
            <input id="${id}" class="profile-inline-input" type="${type}" autocomplete="${autocomplete}"
                aria-label="${label}" aria-describedby="${id}Error" placeholder="${placeholder}">
            <span id="${id}Error" class="shk-error-msg" role="alert" hidden></span>`;
        const input = wrap.querySelector("input");
        input.value = value;
        input.addEventListener("input", () => setError(input, ""));
        input.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                e.preventDefault();
                save();
            } else if (e.key === "Escape") {
                e.preventDefault();
                closeEditors();
            }
        });
        el.hidden = true;
        el.after(wrap);
        return { el, wrap, input };
    }

    function setError(input, msg) {
        const err = document.getElementById(`${input.id}Error`);
        input.setAttribute("aria-invalid", msg ? "true" : "false");
        input.classList.toggle("is-invalid", Boolean(msg));
        if (err) {
            err.textContent = msg;
            err.hidden = !msg;
        }
    }

    function closeEditors() {
        editors.forEach(({ el, wrap }) => {
            wrap.remove();
            el.hidden = false;
        });
        editors = [];
        editing = false;
        editBtn.innerHTML = `${editIcon} <span>Editar perfil</span>`;
    }

    function open() {
        const user = getCurrentUser();
        if (!user) return;
        editing = true;
        editors = [
            buildEditor(nameEl, {
                id: "profileNameInput",
                label: "Nombre completo",
                value: user.nombre || "",
                type: "text",
                autocomplete: "name",
                placeholder: "Nombre y apellidos",
            }),
            buildEditor(phoneEl, {
                id: "profilePhoneInput",
                label: "Teléfono celular",
                value:
                    user.telefono ||
                    (user.esDemo && user.telefono === undefined ? "+51 999 888 777" : ""),
                type: "tel",
                autocomplete: "tel",
                placeholder: "+51 9XX XXX XXX",
            }),
        ];
        editBtn.innerHTML = `${saveIcon} <span>Guardar cambios</span>`;
        editors[0].input.focus();
    }

    function save() {
        const user = getCurrentUser();
        if (!user) return;
        const [nameEd, phoneEd] = editors;
        const nameVal = cleanPersonName(nameEd.input.value);
        const nameMsg = getPersonNameError(nameVal);
        const phoneRaw = phoneEd.input.value.trim();
        const phoneVal = phoneRaw ? normalizePeruPhone(phoneRaw) : "";
        const phoneMsg =
            phoneRaw && !phoneVal
                ? "Ingresa un celular de 9 dígitos que empiece en 9."
                : "";
        setError(nameEd.input, nameMsg);
        setError(phoneEd.input, phoneMsg);
        if (nameMsg || phoneMsg) {
            (nameMsg ? nameEd.input : phoneEd.input).focus();
            return;
        }

        const users = getUsers();
        const idx = users.findIndex((u) => u && u.id === user.id);
        if (idx < 0) return;
        const changed =
            users[idx].nombre !== nameVal || (users[idx].telefono || "") !== phoneVal;
        users[idx].nombre = nameVal;
        users[idx].telefono = phoneVal;
        saveUsers(users);
        setSession(users[idx], getSession()?.recordar !== false);
        closeEditors();
        renderSessionHeader();
        renderSessionUserInfo();
        showToast(changed ? "Datos personales actualizados" : "No hiciste cambios");
    }

    editBtn.addEventListener("click", () => {
        if (editing) save();
        else open();
    });
}

/* ==========================================================================
   CONFIGURACIÓN (configuracion.html: contraseña y avisos)
   ========================================================================== */
function initConfigPage() {
    const form = document.getElementById("configSecurityForm");
    if (!form) return;

    const currentInput = document.getElementById("cfgCurrentPassword");
    const newInput = document.getElementById("cfgNewPassword");
    const confirmInput = document.getElementById("cfgConfirmPassword");
    const notifyInput = document.getElementById("cfgNotifyOrders");
    const passInputs = [currentInput, newInput, confirmInput];

    function setError(input, msg) {
        if (!input) return;
        const card = input.closest(".shk-field-card");
        const err = document.getElementById(`${input.id}Error`);
        input.setAttribute("aria-invalid", msg ? "true" : "false");
        if (card) {
            card.classList.remove("state-error", "state-success");
            if (msg) card.classList.add("state-error");
        }
        if (err) {
            err.textContent = msg;
            err.hidden = !msg;
        }
    }

    passInputs.forEach((input) =>
        input?.addEventListener("input", () => setError(input, "")),
    );

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const user = getCurrentUser();
        if (!user) return;

        const current = currentInput.value;
        const next = newInput.value;
        const confirm = confirmInput.value;
        const wantsPasswordChange = Boolean(current || next || confirm);

        if (wantsPasswordChange) {
            const errors = [
                !current
                    ? "Ingresa tu contraseña actual."
                    : current !== user.password
                      ? "La contraseña actual no es correcta."
                      : "",
                !next
                    ? "Ingresa la nueva contraseña."
                    : next.length < 8 || !/[A-Za-z]/.test(next) || !/\d/.test(next)
                      ? "Debe tener al menos 8 caracteres, una letra y un número."
                      : next === current
                        ? "La nueva contraseña debe ser distinta de la actual."
                        : "",
                !confirm
                    ? "Repite la nueva contraseña."
                    : confirm !== next
                      ? "Las contraseñas no coinciden."
                      : "",
            ];
            passInputs.forEach((input, i) => setError(input, errors[i]));
            const firstBad = errors.findIndex(Boolean);
            if (firstBad >= 0) {
                passInputs[firstBad].focus();
                return;
            }
        } else {
            passInputs.forEach((input) => setError(input, ""));
        }

        const users = getUsers();
        const idx = users.findIndex((u) => u && u.id === user.id);
        if (idx < 0) return;
        const notify = notifyInput ? notifyInput.checked : true;
        const notifyChanged = (users[idx].recibirAlertas !== false) !== notify;
        users[idx].recibirAlertas = notify;
        if (wantsPasswordChange) users[idx].password = next;
        saveUsers(users);
        setSession(users[idx], getSession()?.recordar !== false);
        form.reset();
        if (notifyInput) notifyInput.checked = notify;

        if (wantsPasswordChange) {
            showToast("Contraseña actualizada. Úsala la próxima vez que ingreses");
        } else if (notifyChanged) {
            showToast(notify ? "Activaste las alertas de tus pedidos" : "Desactivaste las alertas de tus pedidos");
        } else {
            showToast("No hiciste cambios");
        }
    });
}

/* ==========================================================================
   DIRECCIONES PAGE (direcciones.html — FASE 3: Libreta real y estado vacío)
   ========================================================================== */
function initAddressesPage() {
    const listGrid = document.getElementById("addressesListGrid");
    if (!listGrid) return;

    const user = getCurrentUser();
    if (!user) return;

    const heroNote = document.getElementById("direccionesHeroNote");
    const newAddrBtn = document.getElementById("scrollNewAddressBtn");
    const newAddrForm = document.getElementById("newAddressForm");
    const aliasInput = document.getElementById("dirAliasInput");
    const distritoInput = document.getElementById("dirDistritoInput");
    const direccionInput = document.getElementById("dirDireccionInput");
    const referenciaInput = document.getElementById("dirReferenciaInput");

    const formTitle = document.querySelector("#newAddressSection h2");
    const formSubmitBtn = newAddrForm ? newAddrForm.querySelector('button[type="submit"]') : null;
    let editingId = null;
    let cancelEditBtn = null;

    function escapeAddrText(value) {
        return String(value ?? "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
    }

    function setEditMode(dir) {
        editingId = dir ? dir.id : null;
        if (formTitle) formTitle.textContent = dir ? "Editar dirección" : "+ Agregar nueva dirección";
        if (formSubmitBtn) formSubmitBtn.textContent = dir ? "Guardar cambios" : "Guardar dirección";
        if (dir) {
            if (aliasInput) aliasInput.value = dir.etiqueta || "";
            if (distritoInput) distritoInput.value = dir.distrito || "";
            if (direccionInput) direccionInput.value = dir.direccion || "";
            if (referenciaInput) referenciaInput.value = dir.referencia === "Sin referencia adicional" ? "" : dir.referencia || "";
            [aliasInput, distritoInput, direccionInput].forEach((i) => setAddrFieldError(i, ""));
            if (!cancelEditBtn && formSubmitBtn) {
                cancelEditBtn = document.createElement("button");
                cancelEditBtn.type = "button";
                cancelEditBtn.className = "btn btn-outline";
                cancelEditBtn.textContent = "Cancelar edición";
                cancelEditBtn.addEventListener("click", () => {
                    newAddrForm.reset();
                    setEditMode(null);
                });
                formSubmitBtn.parentNode.insertBefore(cancelEditBtn, formSubmitBtn);
            }
            newAddrForm.scrollIntoView({ behavior: "smooth", block: "center" });
            if (aliasInput) aliasInput.focus();
        } else if (cancelEditBtn) {
            cancelEditBtn.remove();
            cancelEditBtn = null;
        }
    }

    function renderAddresses() {
        const freshUser = getCurrentUser() || user;
        const dirs = Array.isArray(freshUser.direcciones)
            ? freshUser.direcciones
            : [];

        if (heroNote) {
            if (dirs.length === 0) {
                heroNote.textContent =
                    "Aún no tienes una dirección predeterminada registrada en tu cuenta.";
            } else {
                const mainDir = dirs.find((d) => d.principal) || dirs[0];
                heroNote.textContent = `Tu dirección principal en ${mainDir.distrito} está lista para envíos.`;
            }
        }

        if (dirs.length === 0) {
            listGrid.innerHTML = `<div style="grid-column: 1 / -1;">${renderEmptyStateMarkup({
                icon: "pin",
                title: "Aún no tienes direcciones guardadas",
                text: "Agrega una dirección para agilizar tus próximas compras.",
                ctaLabel: "Agregar dirección",
                ctaId: "emptyAddAddressBtn",
            })}</div>`;
            const emptyBtn = document.getElementById("emptyAddAddressBtn");
            if (emptyBtn && newAddrForm) {
                emptyBtn.addEventListener("click", () => {
                    newAddrForm.scrollIntoView({ behavior: "smooth", block: "center" });
                    if (aliasInput) aliasInput.focus();
                });
            }
            return;
        }

        listGrid.innerHTML = dirs
            .map(
                (dir) => `
                <article class="shk-field-card ${dir.principal ? "state-focus" : ""}">
                    <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 6px;">
                        <strong style="font-family: var(--font-heading); font-size: 17px; display: inline-flex; align-items: center; gap: 6px;">
                            ${getSvgIcon(dir.principal ? "pin" : "building", 16)}
                            <span>${escapeAddrText(dir.etiqueta)}</span>
                        </strong>
                        ${
                            dir.principal
                                ? `<span class="shk-valid-pill">${getSvgIcon("check", 13)} <span>Principal</span></span>`
                                : `<span class="cat-pill-tag">Alternativa</span>`
                        }
                    </div>
                    <p style="font-size: 14px; color: var(--text-primary); margin-bottom: 4px;">${escapeAddrText(dir.direccion)}</p>
                    <p style="font-size: 13px; color: var(--text-secondary);">
                        ${escapeAddrText(dir.distrito)}${dir.referencia ? ` · Ref.: ${escapeAddrText(dir.referencia)}` : ""}
                    </p>
                    <p style="font-size: 12px; color: var(--text-muted); margin-top: 8px;">
                        Recibe: ${escapeAddrText(freshUser.nombre)}${freshUser.telefono ? ` (${escapeAddrText(freshUser.telefono)})` : ""}
                    </p>
                    <div class="address-card-actions">
                        ${
                            !dir.principal
                                ? `<button type="button" class="cat-link-pill js-addr-set-primary" data-id="${dir.id}">Hacer principal</button>`
                                : ""
                        }
                        <button type="button" class="cat-link-pill js-addr-edit" data-id="${dir.id}" aria-label="Editar dirección ${escapeAddrText(dir.etiqueta)}">Editar</button>
                        <button type="button" class="btn-address-delete js-addr-delete" data-id="${dir.id}" aria-label="Eliminar dirección ${escapeAddrText(dir.etiqueta)}">Eliminar</button>
                    </div>
                </article>
            `,
            )
            .join("");
    }

    listGrid.addEventListener("click", (e) => {
        const primaryBtn = e.target.closest(".js-addr-set-primary");
        const deleteBtn = e.target.closest(".js-addr-delete");
        const editBtn = e.target.closest(".js-addr-edit");
        if (!primaryBtn && !deleteBtn && !editBtn) return;

        const users = getUsers();
        const uIdx = users.findIndex((u) => u && u.id === user.id);
        if (uIdx < 0) return;

        const dirs = Array.isArray(users[uIdx].direcciones)
            ? users[uIdx].direcciones
            : [];

        if (editBtn) {
            const target = dirs.find((d) => d.id === editBtn.getAttribute("data-id"));
            if (target) setEditMode(target);
            return;
        }

        if (primaryBtn) {
            const targetId = primaryBtn.getAttribute("data-id");
            dirs.forEach((d) => {
                d.principal = d.id === targetId;
            });
            users[uIdx].direcciones = dirs;
            saveUsers(users);
            renderAddresses();
            showToast("Dirección principal actualizada");
        } else if (deleteBtn) {
            const targetId = deleteBtn.getAttribute("data-id");
            const target = dirs.find((d) => d.id === targetId);
            if (!target) return;
            openAccessibleModal({
                id: "deleteAddressModal",
                titleId: "deleteAddressModalTitle",
                contentHtml: `
                    <div class="shk-modal-body">
                        <div class="shk-modal-icon-circle shk-modal-icon-danger">${getSvgIcon("alertCircle", 24)}</div>
                        <h2 id="deleteAddressModalTitle" class="shk-modal-title">¿Eliminar la dirección "${escapeAddrText(target.etiqueta)}"?</h2>
                        <p class="shk-modal-text">${escapeAddrText(target.direccion)} · ${escapeAddrText(target.distrito)}</p>
                        <div class="shk-modal-actions shk-modal-actions-row">
                            <button type="button" class="btn btn-outline js-modal-close" data-modal-initial-focus>Conservar</button>
                            <button type="button" class="btn btn-danger-outline js-confirm-delete-address">Sí, eliminar</button>
                        </div>
                    </div>
                `,
                onMount: (dialog, closeFn) => {
                    dialog.querySelector(".js-confirm-delete-address")?.addEventListener("click", () => {
                        closeFn();
                        const freshUsers = getUsers();
                        const idx = freshUsers.findIndex((u) => u && u.id === user.id);
                        if (idx < 0) return;
                        const remaining = (freshUsers[idx].direcciones || []).filter((d) => d.id !== targetId);
                        if (remaining.length > 0 && !remaining.some((d) => d.principal)) {
                            remaining[0].principal = true;
                        }
                        freshUsers[idx].direcciones = remaining;
                        saveUsers(freshUsers);
                        if (editingId === targetId) {
                            newAddrForm?.reset();
                            setEditMode(null);
                        }
                        renderAddresses();
                        showToast("Dirección eliminada");
                    });
                },
            });
        }
    });

    if (newAddrBtn && newAddrForm) {
        newAddrBtn.addEventListener("click", () => {
            newAddrForm.scrollIntoView({ behavior: "smooth", block: "center" });
            if (aliasInput) aliasInput.focus();
        });
    }

    function setAddrFieldError(input, msg) {
        if (!input) return;
        const card = input.closest(".shk-field-card");
        const err = document.getElementById(`${input.id}Error`);
        input.setAttribute("aria-invalid", msg ? "true" : "false");
        if (card) {
            card.classList.remove("state-error", "state-success");
            if (msg) card.classList.add("state-error");
        }
        if (err) {
            err.textContent = msg;
            err.hidden = !msg;
        }
    }

    [aliasInput, distritoInput, direccionInput].forEach((input) => {
        input?.addEventListener("input", () => {
            if (input.getAttribute("aria-invalid") === "true" && input.value.trim()) {
                setAddrFieldError(input, "");
            }
        });
    });

    if (newAddrForm) {
        newAddrForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const etq = aliasInput ? aliasInput.value.trim() : "";
            const dist = distritoInput ? distritoInput.value.trim() : "";
            const dir = direccionInput ? direccionInput.value.trim() : "";
            const ref = referenciaInput ? referenciaInput.value.trim() : "";

            const checks = [
                [aliasInput, etq.length >= 2 ? "" : "Ingresa una etiqueta, por ejemplo Casa u Oficina."],
                [distritoInput, dist.length >= 3 ? "" : "Ingresa el distrito y la ciudad."],
                [
                    direccionInput,
                    !dir
                        ? "Ingresa la dirección exacta."
                        : dir.length < 6 || !/\d/.test(dir)
                          ? "Incluye la calle y el número, por ejemplo Av. Grau 245."
                          : "",
                ],
            ];
            let firstInvalid = null;
            checks.forEach(([input, msg]) => {
                setAddrFieldError(input, msg);
                if (msg && !firstInvalid) firstInvalid = input;
            });
            if (firstInvalid) {
                firstInvalid.focus();
                return;
            }

            const users = getUsers();
            const uIdx = users.findIndex((u) => u && u.id === user.id);
            if (uIdx < 0) return;

            const currentDirs = Array.isArray(users[uIdx].direcciones)
                ? users[uIdx].direcciones
                : [];
            if (editingId) {
                const target = currentDirs.find((d) => d.id === editingId);
                if (target) {
                    target.etiqueta = etq;
                    target.distrito = dist;
                    target.direccion = dir;
                    target.referencia = ref;
                }
                users[uIdx].direcciones = currentDirs;
                saveUsers(users);
                newAddrForm.reset();
                setEditMode(null);
                renderAddresses();
                showToast("Dirección actualizada");
                return;
            }
            currentDirs.push({
                id: `dir-${Date.now()}`,
                etiqueta: etq,
                direccion: dir,
                distrito: dist,
                referencia: ref,
                principal: currentDirs.length === 0,
            });
            users[uIdx].direcciones = currentDirs;
            saveUsers(users);
            newAddrForm.reset();
            renderAddresses();
            showToast("Nueva dirección guardada en tu libreta");
        });
    }

    renderAddresses();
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
   PASSWORD STRENGTH & FORM HELPERS (FASE 3)
   ========================================================================== */
function evaluatePasswordStrength(password) {
    const val = String(password || "");
    const hasLetter = /[a-zA-ZÁÉÍÓÚáéíóúÑñ]/.test(val);
    const hasDigit = /\d/.test(val);
    const hasUpper = /[A-ZÁÉÍÓÚÑ]/.test(val);
    const hasLower = /[a-záéíóúñ]/.test(val);
    const hasSymbol = /[^a-zA-Z0-9ÁÉÍÓÚáéíóúÑñ\s]/.test(val);
    const isValid = val.length >= 8 && hasLetter && hasDigit;

    if (!val) {
        return { isValid: false, level: 0, key: "empty", label: "Sin ingresar" };
    }
    if (!isValid) {
        return { isValid: false, level: 1, key: "weak", label: "Débil" };
    }
    if (
        (val.length >= 10 && ((hasUpper && hasLower) || hasSymbol)) ||
        val.length >= 12
    ) {
        return { isValid: true, level: 3, key: "strong", label: "Fuerte" };
    }
    return { isValid: true, level: 2, key: "medium", label: "Media" };
}

function updateStrengthMeter(meterEl, password) {
    if (!meterEl) return evaluatePasswordStrength(password);
    const res = evaluatePasswordStrength(password);
    meterEl.setAttribute("data-level", String(res.level));
    const textEl = meterEl.querySelector(".js-strength-text");
    if (textEl) {
        textEl.textContent =
            res.level === 0
                ? "Mínimo 8 caracteres, al menos una letra y un número."
                : `Seguridad: ${res.label}`;
    }
    return res;
}

function bindPasswordToggle(btnEl, inputEl) {
    if (!btnEl || !inputEl) return;
    btnEl.addEventListener("click", () => {
        const isHidden = inputEl.type === "password";
        inputEl.type = isHidden ? "text" : "password";
        btnEl.setAttribute("aria-pressed", isHidden ? "true" : "false");
        btnEl.setAttribute(
            "aria-label",
            isHidden ? "Ocultar contraseña" : "Mostrar contraseña",
        );
        btnEl.innerHTML = getSvgIcon(isHidden ? "eyeOff" : "eye", 18);
    });
}

/* ==========================================================================
   LOGIN REAL (login.html — FASE 1 + aviso Fase 3)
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
    const formNotice = document.getElementById("loginFormNotice");
    const submitBtn = document.getElementById("loginSubmitBtn");

    try {
        const noticeMsg = sessionStorage.getItem("shamakito_login_notice_v1");
        if (noticeMsg) {
            sessionStorage.removeItem("shamakito_login_notice_v1");
            if (formNotice) {
                formNotice.textContent = noticeMsg;
                formNotice.hidden = false;
            }
            showToast(noticeMsg);
        }
    } catch (e) {}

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
            const destination =
                !redirectParam && isAdminUser(user)
                    ? "admin.html"
                    : safeRedirect(redirectParam);
            navigateWithTransition(destination);
        }, 750);
    });
}

/* ==========================================================================
   REGISTRO COMPLETO (registro.html — FASE 3)
   ========================================================================== */
function initRegisterPage() {
    const form = document.getElementById("registerForm");
    if (!form) return;

    const redirectParam = new URLSearchParams(window.location.search).get(
        "redirect",
    );
    const encodedRedirect = redirectParam
        ? encodeURIComponent(safeRedirect(redirectParam))
        : "";
    const loginHref = encodedRedirect
        ? `login.html?redirect=${encodedRedirect}`
        : "login.html";

    const loginLinkEl = document.getElementById("regLoginLink");
    if (loginLinkEl && encodedRedirect) {
        loginLinkEl.href = loginHref;
    }

    const nameInput = document.getElementById("regName");
    const emailInput = document.getElementById("regEmail");
    const passwordInput = document.getElementById("regPassword");
    const confirmInput = document.getElementById("regPasswordConfirm");
    const termsCheckbox = document.getElementById("regTerms");

    const nameCard = document.getElementById("regNameCard");
    const emailCard = document.getElementById("regEmailCard");
    const passwordCard = document.getElementById("regPasswordCard");
    const confirmCard = document.getElementById("regConfirmCard");

    const nameError = document.getElementById("regNameError");
    const emailError = document.getElementById("regEmailError");
    const passwordError = document.getElementById("regPasswordError");
    const confirmError = document.getElementById("regConfirmError");
    const termsError = document.getElementById("regTermsError");

    const nameValidPill = document.getElementById("regNameValid");
    const emailValidPill = document.getElementById("regEmailValid");
    const strengthMeter = document.getElementById("regPasswordStrength");
    const submitBtn = document.getElementById("regSubmitBtn");

    bindPasswordToggle(
        document.getElementById("toggleRegPasswordBtn"),
        passwordInput,
    );
    bindPasswordToggle(
        document.getElementById("toggleRegConfirmBtn"),
        confirmInput,
    );

    const touched = {
        name: false,
        email: false,
        password: false,
        confirm: false,
        terms: false,
    };

    function setCardState(card, state) {
        if (!card) return;
        card.classList.remove("state-focus", "state-success", "state-error");
        if (state) card.classList.add(state);
    }

    function checkName(showError) {
        const val = nameInput ? nameInput.value.trim() : "";
        const nameMsg = getPersonNameError(val);
        const ok = !nameMsg;
        if (!val && !showError) {
            setCardState(
                nameCard,
                document.activeElement === nameInput ? "state-focus" : "",
            );
            if (nameError) nameError.hidden = true;
            if (nameValidPill) nameValidPill.hidden = true;
            nameInput?.setAttribute("aria-invalid", "false");
            return false;
        }
        if (ok) {
            setCardState(nameCard, "state-success");
            if (nameError) nameError.hidden = true;
            if (nameValidPill) nameValidPill.hidden = false;
            nameInput?.setAttribute("aria-invalid", "false");
            return true;
        }
        if (showError) {
            setCardState(nameCard, "state-error");
            if (nameError) {
                nameError.textContent = nameMsg;
                nameError.hidden = false;
            }
            nameInput?.setAttribute("aria-invalid", "true");
        }
        if (nameValidPill) nameValidPill.hidden = true;
        return false;
    }

    function checkEmail(showError) {
        const val = emailInput ? emailInput.value.trim() : "";
        const formatOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
        const existingUser = formatOk ? findUserByEmail(val) : null;

        if (!val && !showError) {
            setCardState(
                emailCard,
                document.activeElement === emailInput ? "state-focus" : "",
            );
            if (emailError) emailError.hidden = true;
            if (emailValidPill) emailValidPill.hidden = true;
            emailInput?.setAttribute("aria-invalid", "false");
            return false;
        }
        if (existingUser) {
            setCardState(emailCard, "state-error");
            if (emailValidPill) emailValidPill.hidden = true;
            if (emailError) {
                emailError.innerHTML = `Este correo ya tiene una cuenta. <a href="${loginHref}">¿Quieres iniciar sesión?</a>`;
                emailError.hidden = false;
            }
            emailInput?.setAttribute("aria-invalid", "true");
            return false;
        }
        if (formatOk) {
            setCardState(emailCard, "state-success");
            if (emailError) emailError.hidden = true;
            if (emailValidPill) emailValidPill.hidden = false;
            emailInput?.setAttribute("aria-invalid", "false");
            return true;
        }
        if (showError || val.length > 0) {
            setCardState(emailCard, "state-error");
            if (emailError) {
                emailError.textContent =
                    "Ingresa un correo electrónico válido (ej. nombre@correo.com).";
                emailError.hidden = false;
            }
            emailInput?.setAttribute("aria-invalid", "true");
        }
        if (emailValidPill) emailValidPill.hidden = true;
        return false;
    }

    function checkPassword(showError) {
        const val = passwordInput ? passwordInput.value : "";
        const res = updateStrengthMeter(strengthMeter, val);
        if (!val && !showError) {
            setCardState(
                passwordCard,
                document.activeElement === passwordInput ? "state-focus" : "",
            );
            if (passwordError) passwordError.hidden = true;
            passwordInput?.setAttribute("aria-invalid", "false");
            return false;
        }
        if (res.isValid) {
            setCardState(passwordCard, "state-success");
            if (passwordError) passwordError.hidden = true;
            passwordInput?.setAttribute("aria-invalid", "false");
            return true;
        }
        if (showError) {
            setCardState(passwordCard, "state-error");
            if (passwordError) {
                passwordError.textContent =
                    "Debe tener al menos 8 caracteres, una letra y un número.";
                passwordError.hidden = false;
            }
            passwordInput?.setAttribute("aria-invalid", "true");
        } else {
            setCardState(
                passwordCard,
                document.activeElement === passwordInput ? "state-focus" : "",
            );
        }
        return false;
    }

    function checkConfirm(showError) {
        const passVal = passwordInput ? passwordInput.value : "";
        const confVal = confirmInput ? confirmInput.value : "";
        const ok = confVal.length > 0 && confVal === passVal;
        if (!confVal && !showError) {
            setCardState(
                confirmCard,
                document.activeElement === confirmInput ? "state-focus" : "",
            );
            if (confirmError) confirmError.hidden = true;
            confirmInput?.setAttribute("aria-invalid", "false");
            return false;
        }
        if (ok) {
            setCardState(confirmCard, "state-success");
            if (confirmError) confirmError.hidden = true;
            confirmInput?.setAttribute("aria-invalid", "false");
            return true;
        }
        if (showError || confVal.length > 0) {
            setCardState(confirmCard, "state-error");
            if (confirmError) {
                confirmError.textContent = "Las contraseñas no coinciden.";
                confirmError.hidden = false;
            }
            confirmInput?.setAttribute("aria-invalid", "true");
        }
        return false;
    }

    function checkTerms(showError) {
        const ok = Boolean(termsCheckbox && termsCheckbox.checked);
        if (!ok && showError && termsError) {
            termsError.textContent =
                "Debes aceptar los términos y la política de privacidad.";
            termsError.hidden = false;
        } else if (termsError) {
            termsError.hidden = true;
        }
        return ok;
    }

    function refreshAll() {
        const okName = checkName(touched.name);
        const okEmail = checkEmail(touched.email);
        const okPass = checkPassword(touched.password);
        const okConf = checkConfirm(touched.confirm);
        const okTerms = checkTerms(touched.terms);
        if (submitBtn) {
            submitBtn.disabled = !(
                okName &&
                okEmail &&
                okPass &&
                okConf &&
                okTerms
            );
        }
    }

    if (nameInput) {
        nameInput.addEventListener("focus", () => {
            if (!nameCard.classList.contains("state-error")) {
                setCardState(nameCard, "state-focus");
            }
        });
        nameInput.addEventListener("input", () => {
            if (nameInput.value.trim().length >= 3) touched.name = true;
            refreshAll();
        });
        nameInput.addEventListener("blur", () => {
            touched.name = true;
            refreshAll();
        });
    }

    if (emailInput) {
        emailInput.addEventListener("focus", () => {
            if (!emailCard.classList.contains("state-error")) {
                setCardState(emailCard, "state-focus");
            }
        });
        emailInput.addEventListener("input", refreshAll);
        emailInput.addEventListener("blur", () => {
            touched.email = true;
            refreshAll();
        });
    }

    if (passwordInput) {
        passwordInput.addEventListener("focus", () => {
            if (!passwordCard.classList.contains("state-error")) {
                setCardState(passwordCard, "state-focus");
            }
        });
        passwordInput.addEventListener("input", refreshAll);
        passwordInput.addEventListener("blur", () => {
            touched.password = true;
            refreshAll();
        });
    }

    if (confirmInput) {
        confirmInput.addEventListener("focus", () => {
            if (!confirmCard.classList.contains("state-error")) {
                setCardState(confirmCard, "state-focus");
            }
        });
        confirmInput.addEventListener("input", refreshAll);
        confirmInput.addEventListener("blur", () => {
            touched.confirm = true;
            refreshAll();
        });
    }

    if (termsCheckbox) {
        termsCheckbox.addEventListener("change", () => {
            touched.terms = true;
            refreshAll();
        });
    }

    form.querySelectorAll('.register-terms-link[href="#"]').forEach((link) => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            showToast("Documento legal informativo de Shamakito");
        });
    });

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        if (submitBtn && submitBtn.classList.contains("is-loading")) return;

        touched.name = true;
        touched.email = true;
        touched.password = true;
        touched.confirm = true;
        touched.terms = true;
        refreshAll();

        if (submitBtn && submitBtn.disabled) return;

        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.classList.add("is-loading");
            submitBtn.setAttribute("aria-busy", "true");
            submitBtn.innerHTML = `<span class="btn-spinner" aria-hidden="true"></span> <span>Creando tu cuenta...</span>`;
        }

        setTimeout(() => {
            const nombre = cleanPersonName(nameInput.value);
            const email = emailInput.value.trim().toLowerCase();
            const password = passwordInput.value;

            const newUser = {
                id: `usr-${Date.now()}`,
                nombre,
                email,
                // SIMULACIÓN SOLO FRONT: contraseña de prueba almacenada en localStorage únicamente para la demo.
                password,
                creado: new Date().toISOString(),
                esDemo: false,
                edadHijo: null,
                direcciones: [],
                favoritos: [],
            };

            const users = getUsers();
            users.push(newUser);
            saveUsers(users);
            setSession(newUser, true);

            const targetUrl = encodedRedirect
                ? `bienvenida.html?redirect=${encodedRedirect}`
                : "bienvenida.html";
            navigateWithTransition(targetUrl);
        }, 750);
    });

    refreshAll();
}

/* ==========================================================================
   BIENVENIDA (bienvenida.html — FASE 3)
   ========================================================================== */
function initWelcomePage() {
    const container = document.getElementById("welcomePageContainer");
    if (!container) return;

    const user = getCurrentUser();
    if (!user) return;

    const firstName = getFirstName(user.nombre);
    const params = new URLSearchParams(window.location.search);
    const redirectParam = params.get("redirect");
    const safeBackTarget = redirectParam ? safeRedirect(redirectParam) : "";
    const cameFromPurchase =
        safeBackTarget === "checkout.html" || safeBackTarget === "carrito.html";

    const ages = ["0–1 año", "1–3 años", "3–6 años", "6+ años"];

    container.innerHTML = `
        <div class="container" style="padding: 36px 28px 64px;">
            <section class="welcome-hero-card">
                <div class="welcome-hero-intro">
                    <span class="section-eyebrow">
                        ${getSvgIcon("checkCircle", 16)}
                        CUENTA CREADA CON ÉXITO
                    </span>
                    <h1>¡Bienvenido a Shamakito, ${firstName}!</h1>
                    <p>
                        En la pedagogía Montessori, cada material invita a descubrir el mundo a través de las manos,
                        fomentando la concentración, la autonomía y el disfrute en cada etapa de crecimiento.
                    </p>
                </div>

                <div class="welcome-coupon-card">
                    <small>REGALO DE PRIMERA COMPRA</small>
                    <strong>15 % de descuento</strong>
                    <p>Válido únicamente en tu primer pedido usando el código:</p>
                    <div class="welcome-coupon-code-row">
                        <span class="welcome-coupon-code" id="welcomeCouponCode">BIENVENIDA15</span>
                        <button type="button" id="copyWelcomeCouponBtn" class="btn btn-cta btn-sm">
                            Copiar código
                        </button>
                    </div>
                </div>
            </section>

            <section class="welcome-age-section">
                <div class="welcome-age-header">
                    <h2>¿Qué edad tiene tu peque? <span class="welcome-optional-tag">(Opcional)</span></h2>
                    <p>Elige una etapa para ver 3 juguetes y mobiliario pensados para su momento actual.</p>
                </div>

                <div class="welcome-age-pills" id="welcomeAgePills" role="group" aria-label="Edad del niño">
                    ${ages
                        .map(
                            (ageLabel) => `
                            <button
                                type="button"
                                class="welcome-age-pill js-welcome-age-pill ${user.edadHijo === ageLabel ? "active" : ""}"
                                data-age="${ageLabel}"
                                aria-pressed="${user.edadHijo === ageLabel ? "true" : "false"}"
                            >
                                ${ageLabel}
                            </button>
                        `,
                        )
                        .join("")}
                </div>

                <div id="welcomeRecommendationsWrap" class="welcome-reco-wrap" hidden>
                    <h3 id="welcomeRecoTitle">Recomendados para esta etapa</h3>
                    <div id="welcomeRecoGrid" class="favorites-3-grid"></div>
                </div>
            </section>

            <div class="welcome-actions-row">
                <a href="catalogo.html" class="btn btn-cta">Explorar productos</a>
                ${
                    cameFromPurchase
                        ? `<a href="carrito.html" class="btn btn-outline">Volver a mi carrito</a>`
                        : ""
                }
            </div>
        </div>
    `;

    const copyBtn = document.getElementById("copyWelcomeCouponBtn");
    if (copyBtn) {
        copyBtn.addEventListener("click", () => {
            const codeText = "BIENVENIDA15";
            const finishCopy = () => {
                copyBtn.textContent = "Código copiado";
                showToast("Código BIENVENIDA15 copiado");
                setTimeout(() => {
                    copyBtn.textContent = "Copiar código";
                }, 2000);
            };

            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard
                    .writeText(codeText)
                    .then(finishCopy)
                    .catch(finishCopy);
            } else {
                const ta = document.createElement("textarea");
                ta.value = codeText;
                document.body.appendChild(ta);
                ta.select();
                try {
                    document.execCommand("copy");
                } catch (err) {}
                ta.remove();
                finishCopy();
            }
        });
    }

    const recoWrap = document.getElementById("welcomeRecommendationsWrap");
    const recoTitle = document.getElementById("welcomeRecoTitle");
    const recoGrid = document.getElementById("welcomeRecoGrid");

    function renderRecommendations(selectedAge) {
        if (!recoWrap || !recoGrid || !selectedAge) return;
        const favs = getFavorites();
        const matches = SHAMAKITO_PRODUCTS.filter(
            (p) => Array.isArray(p.edad) && p.edad.includes(selectedAge),
        ).slice(0, 3);

        if (recoTitle) {
            recoTitle.textContent = `3 materiales recomendados para ${selectedAge}`;
        }
        recoGrid.innerHTML = matches
            .map((p) => {
                const isFav = favs.includes(p.id);
                return `
                    <article class="product-card">
                        <div class="product-thumb-wrap">
                            <button type="button" class="fav-btn js-fav-toggle ${isFav ? "active" : ""}" data-id="${p.id}" aria-label="Guardar ${p.title} en favoritos">
                                ${getSvgIcon("heart", 16)}
                            </button>
                            <a href="${p.url}">
                                <img src="${p.image}" alt="${p.title}">
                            </a>
                        </div>
                        <div class="product-body">
                            <span class="product-cat">${p.category}</span>
                            <h3 class="product-title"><a href="${p.url}">${p.title}</a></h3>
                            <div class="product-footer">
                                <span class="product-price">S/ ${p.price.toFixed(2)}</span>
                                <button type="button" class="btn btn-cta btn-sm js-add-to-cart" data-id="${p.id}">+ Carrito</button>
                            </div>
                        </div>
                    </article>
                `;
            })
            .join("");
        recoWrap.hidden = false;
    }

    const pills = container.querySelectorAll(".js-welcome-age-pill");
    pills.forEach((pill) => {
        pill.addEventListener("click", () => {
            const chosenAge = pill.getAttribute("data-age");
            pills.forEach((p) => {
                const active = p === pill;
                p.classList.toggle("active", active);
                p.setAttribute("aria-pressed", active ? "true" : "false");
            });

            const users = getUsers();
            const idx = users.findIndex((u) => u && u.id === user.id);
            if (idx >= 0) {
                users[idx].edadHijo = chosenAge;
                saveUsers(users);
            }
            renderRecommendations(chosenAge);
        });
    });

    if (user.edadHijo) {
        renderRecommendations(user.edadHijo);
    }
}

/* ==========================================================================
   RECUPERAR CONTRASEÑA EN 3 PASOS (recuperar.html — FASE 3)
   ========================================================================== */
function initRecoverPage() {
    const wrap = document.getElementById("recoverPageFormWrap");
    if (!wrap) return;

    const step1Form = document.getElementById("recoverStep1Form");
    const step2Form = document.getElementById("recoverStep2Form");
    const step3Form = document.getElementById("recoverStep3Form");
    const stepPills = document.querySelectorAll(".js-recover-step-pill");

    const emailInput = document.getElementById("recoverEmail");
    const emailCard = document.getElementById("recoverEmailCard");
    const emailError = document.getElementById("recoverEmailError");
    const step1Status = document.getElementById("recoverStep1Status");

    const demoCodeBox = document.getElementById("recoverDemoCodeBox");
    const codeInput = document.getElementById("recoverCode");
    const codeCard = document.getElementById("recoverCodeCard");
    const codeError = document.getElementById("recoverCodeError");
    const resendBtn = document.getElementById("resendCodeBtn");

    const newPassInput = document.getElementById("recoverNewPass");
    const confirmPassInput = document.getElementById("recoverConfirmPass");
    const newPassCard = document.getElementById("recoverNewPassCard");
    const confirmPassCard = document.getElementById("recoverConfirmPassCard");
    const newPassError = document.getElementById("recoverNewPassError");
    const confirmPassError = document.getElementById("recoverConfirmPassError");
    const strengthMeter = document.getElementById("recoverPasswordStrength");

    bindPasswordToggle(
        document.getElementById("toggleRecoverPassBtn"),
        newPassInput,
    );
    bindPasswordToggle(
        document.getElementById("toggleRecoverConfirmBtn"),
        confirmPassInput,
    );

    let targetEmail = "";
    let generatedCode = "";
    let resendTimer = null;

    function generateSixDigitCode() {
        return String(Math.floor(100000 + Math.random() * 900000));
    }

    function startResendCooldown() {
        if (resendTimer) {
            clearInterval(resendTimer);
            resendTimer = null;
        }
        if (!resendBtn) return;
        let remaining = 30;
        resendBtn.disabled = true;
        resendBtn.textContent = `Reenviar código (${remaining} s)`;

        resendTimer = setInterval(() => {
            remaining--;
            if (remaining <= 0) {
                clearInterval(resendTimer);
                resendTimer = null;
                resendBtn.disabled = false;
                resendBtn.textContent = "Reenviar código";
            } else {
                resendBtn.textContent = `Reenviar código (${remaining} s)`;
            }
        }, 1000);
    }

    function goToStep(stepNumber) {
        if (step1Form) step1Form.hidden = stepNumber !== 1;
        if (step2Form) step2Form.hidden = stepNumber !== 2;
        if (step3Form) step3Form.hidden = stepNumber !== 3;
        stepPills.forEach((pill) => {
            const num = Number(pill.getAttribute("data-step"));
            pill.classList.toggle("active", num === stepNumber);
            pill.classList.toggle("done", num < stepNumber);
        });
    }

    if (step1Form) {
        step1Form.addEventListener("submit", (e) => {
            e.preventDefault();
            const val = emailInput ? emailInput.value.trim() : "";
            const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);

            if (!isValid) {
                emailCard?.classList.add("state-error");
                if (emailError) {
                    emailError.textContent =
                        "Ingresa un correo electrónico válido.";
                    emailError.hidden = false;
                }
                emailInput?.focus();
                return;
            }

            emailCard?.classList.remove("state-error");
            emailCard?.classList.add("state-success");
            if (emailError) emailError.hidden = true;

            const neutralMsg =
                "Si el correo está registrado, te enviamos un código";
            if (step1Status) {
                step1Status.textContent = neutralMsg;
                step1Status.hidden = false;
            }

            const matchedUser = findUserByEmail(val);
            if (!matchedUser) {
                return;
            }

            targetEmail = matchedUser.email;
            generatedCode = generateSixDigitCode();
            if (demoCodeBox) {
                demoCodeBox.innerHTML = `${getSvgIcon("shield", 16)} <span>Código de prueba: <strong>${generatedCode}</strong></span>`;
            }
            goToStep(2);
            startResendCooldown();
            if (codeInput) codeInput.focus();
        });
    }

    if (emailInput) {
        emailInput.addEventListener("input", () => {
            emailCard?.classList.remove("state-error", "state-success");
            if (emailError) emailError.hidden = true;
            if (step1Status) step1Status.hidden = true;
        });
    }

    if (resendBtn) {
        resendBtn.addEventListener("click", () => {
            generatedCode = generateSixDigitCode();
            if (demoCodeBox) {
                demoCodeBox.innerHTML = `${getSvgIcon("shield", 16)} <span>Código de prueba: <strong>${generatedCode}</strong></span>`;
            }
            startResendCooldown();
            showToast("Nuevo código de prueba generado");
        });
    }

    if (step2Form) {
        step2Form.addEventListener("submit", (e) => {
            e.preventDefault();
            const entered = codeInput ? codeInput.value.trim() : "";
            if (!/^\d{6}$/.test(entered) || entered !== generatedCode) {
                codeCard?.classList.add("state-error");
                if (codeError) {
                    codeError.textContent =
                        "El código ingresado no coincide o es inválido.";
                    codeError.hidden = false;
                }
                codeInput?.focus();
                return;
            }
            codeCard?.classList.remove("state-error");
            codeCard?.classList.add("state-success");
            if (codeError) codeError.hidden = true;
            if (resendTimer) {
                clearInterval(resendTimer);
                resendTimer = null;
            }
            goToStep(3);
            if (newPassInput) newPassInput.focus();
        });
    }

    if (codeInput) {
        codeInput.addEventListener("input", () => {
            codeInput.value = codeInput.value.replace(/\D/g, "").slice(0, 6);
            codeCard?.classList.remove("state-error");
            if (codeError) codeError.hidden = true;
        });
    }

    function validateStep3() {
        const p1 = newPassInput ? newPassInput.value : "";
        const p2 = confirmPassInput ? confirmPassInput.value : "";
        const strength = updateStrengthMeter(strengthMeter, p1);
        const match = p2.length > 0 && p2 === p1;

        newPassCard?.classList.remove("state-error", "state-success");
        if (p1) {
            newPassCard?.classList.add(
                strength.isValid ? "state-success" : "state-error",
            );
        }
        if (newPassError) {
            newPassError.textContent =
                p1 && !strength.isValid
                    ? "Debe tener al menos 8 caracteres, una letra y un número."
                    : "";
            newPassError.hidden = !p1 || strength.isValid;
        }

        confirmPassCard?.classList.remove("state-error", "state-success");
        if (p2) {
            confirmPassCard?.classList.add(match ? "state-success" : "state-error");
        }
        if (confirmPassError) {
            confirmPassError.textContent =
                p2 && !match ? "Las contraseñas no coinciden." : "";
            confirmPassError.hidden = !p2 || match;
        }
        return strength.isValid && match;
    }

    if (newPassInput) newPassInput.addEventListener("input", validateStep3);
    if (confirmPassInput)
        confirmPassInput.addEventListener("input", validateStep3);

    if (step3Form) {
        step3Form.addEventListener("submit", (e) => {
            e.preventDefault();
            if (!validateStep3()) return;

            const users = getUsers();
            const idx = users.findIndex(
                (u) =>
                    u &&
                    typeof u.email === "string" &&
                    u.email.trim().toLowerCase() === targetEmail.toLowerCase(),
            );
            if (idx >= 0 && users[idx].password === newPassInput.value) {
                newPassCard?.classList.remove("state-success");
                newPassCard?.classList.add("state-error");
                if (newPassError) {
                    newPassError.textContent =
                        "Esa es tu contraseña actual. Elige una distinta.";
                    newPassError.hidden = false;
                }
                newPassInput.setAttribute("aria-invalid", "true");
                newPassInput.focus();
                return;
            }
            if (idx >= 0) {
                // SIMULACIÓN SOLO FRONT: contraseña actualizada en localStorage para la demo.
                users[idx].password = newPassInput.value;
                saveUsers(users);
            }

            try {
                sessionStorage.setItem(
                    "shamakito_login_notice_v1",
                    "Contraseña actualizada. Ya puedes iniciar sesión",
                );
            } catch (err) {}

            navigateWithTransition("login.html");
        });
    }
}

/* ==========================================================================
   GESTIÓN DE PEDIDOS DEL ADMINISTRADOR (admin.html)
   Shamakito despacha con agencias externas (Shalom, Olva Courier). El admin
   registra el código que da la agencia y consulta su API de seguimiento
   (simulada en este prototipo: cada consulta trae el siguiente movimiento).
   ========================================================================== */
function initAdminOrdersPage() {
    const page = document.getElementById("adminOrdersPage");
    const list = document.getElementById("adminOrdersList");
    if (!page || !list) return;
    const admin = getCurrentUser();
    if (!isAdminUser(admin)) return;

    const pills = page.querySelectorAll(".js-admin-filter-pill");
    const searchInput = document.getElementById("adminOrdersSearch");
    const countEl = document.getElementById("adminOrdersCount");
    let activeFilter = "todos";
    let query = "";

    const STATUS = {
        preparacion: { label: "Por despachar", pill: "received" },
        enviados: { label: "En tránsito", pill: "in-transit" },
        entregados: { label: "Entregado", pill: "delivered" },
        cancelados: { label: "Cancelado", pill: "cancelled" },
    };
    const ORDER_RANK = { preparacion: 0, enviados: 1, entregados: 2, cancelados: 3 };

    function saveOrder(updated) {
        const orders = getOrders();
        const idx = orders.findIndex((o) => o && o.codigo === updated.codigo);
        if (idx >= 0) orders[idx] = updated;
        saveOrders(orders);
    }

    function findOrder(code) {
        return getOrders().find((o) => o && o.codigo === code) || null;
    }

    function pushHistory(order, estado) {
        order.historial = Array.isArray(order.historial) ? order.historial : [];
        order.historial.push({ estado, fecha: new Date().toISOString() });
        order.estado = estado;
    }

    function itemsSummary(order) {
        return (order.items || [])
            .map((item) => {
                const p = SHAMAKITO_PRODUCTS.find((prod) => prod.id === item.id);
                return `${p ? p.title : item.id} (×${item.qty})`;
            })
            .join(" · ");
    }

    function renderKpis(orders) {
        const count = (st) => orders.filter((o) => o.estado === st).length;
        const set = (id, v) => {
            const el = document.getElementById(id);
            if (el) el.textContent = v;
        };
        const prep = count("preparacion");
        set("adminKpiPrep", String(prep));
        set("adminKpiPrepSub", prep ? "Necesitan código de agencia" : "Todo despachado");
        set("adminKpiTransit", String(count("enviados")));
        set("adminKpiDelivered", String(count("entregados")));
        set("adminKpiCancelled", String(count("cancelados")));
    }

    function actionsMarkup(order) {
        const code = shkEscape(order.codigo);
        const btns = [];
        const courier = getCourier(order.courier);
        if (order.estado === "preparacion") {
            if (isCourierShipping(order)) {
                btns.push(`<button type="button" class="btn btn-cta btn-sm js-admin-ship" data-code="${code}">Registrar envío</button>`);
            } else {
                btns.push(`<button type="button" class="btn btn-cta btn-sm js-admin-ready" data-code="${code}">Marcar listo para recojo</button>`);
            }
            btns.push(`<button type="button" class="btn-cancel-order js-admin-cancel" data-code="${code}">Cancelar pedido</button>`);
        } else if (order.estado === "enviados") {
            if (isCourierShipping(order) && order.tracking) {
                btns.push(`<button type="button" class="btn btn-cta btn-sm js-admin-sync" data-code="${code}">Consultar API de ${shkEscape(courier ? courier.nombre : "la agencia")}</button>`);
                btns.push(`<button type="button" class="cat-link-pill js-admin-edit-code" data-code="${code}">Corregir código</button>`);
            } else {
                btns.push(`<button type="button" class="btn btn-cta btn-sm js-admin-deliver" data-code="${code}">Marcar como entregado</button>`);
            }
        }
        return btns.join("");
    }

    function trackingCell(order) {
        if (!isCourierShipping(order)) {
            return `<strong>Sin agencia</strong><span>Se entrega en el taller</span>`;
        }
        const courier = getCourier(order.courier);
        const t = order.tracking;
        if (!t || !t.codigo) {
            return `<strong>${courier ? shkEscape(courier.nombre) : "Agencia por asignar"}</strong><span>Sin código de seguimiento</span>`;
        }
        const eventos = Array.isArray(t.eventos) ? t.eventos : [];
        const last = eventos[eventos.length - 1];
        const total = getTrackingSteps(order).length;
        return `
            <strong>${shkEscape(courier ? courier.nombre : "Agencia")} · <span class="shipment-code shipment-code-sm">${shkEscape(t.codigo)}</span></strong>
            <span>${last ? `${shkEscape(last.detalle)} (${eventos.length}/${total})` : "Sin movimientos"}</span>
            ${t.consultado ? `<span>Última consulta a la API: ${formatOrderDate(t.consultado)}</span>` : ""}
        `;
    }

    function cardMarkup(order) {
        const client = getOrderClient(order);
        const meta = { ...(STATUS[order.estado] || STATUS.preparacion) };
        if (order.estado === "enviados" && order.metodoEnvio === "Recojo en tienda") {
            meta.label = "Listo para recojo";
        }
        return `
            <article class="order-detail-card admin-order-card js-admin-card" data-status="${order.estado}" data-code="${shkEscape(order.codigo)}">
                <div class="order-detail-top">
                    <div>
                        <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                            <strong style="font-family: var(--font-heading); font-size: 17px;">#${shkEscape(order.codigo)}</strong>
                            <span class="order-status-pill ${meta.pill}">${meta.label}</span>
                        </div>
                        <p class="admin-order-items">${shkEscape(itemsSummary(order))}</p>
                    </div>
                    <div style="text-align: right;">
                        <small class="admin-order-date">${formatOrderDate(order.fecha)}</small>
                        <strong style="font-family: var(--font-heading); font-size: 20px; display: block;">S/ ${Number(order.total).toFixed(2)}</strong>
                    </div>
                </div>
                <div class="admin-order-grid">
                    <div class="admin-order-cell">
                        <small>Cliente</small>
                        <strong>${shkEscape(client.nombre)}</strong>
                        <span>${shkEscape(client.email)}</span>
                        ${client.telefono ? `<span>${shkEscape(client.telefono)}</span>` : ""}
                    </div>
                    <div class="admin-order-cell">
                        <small>Entrega</small>
                        <strong>${shkEscape(order.metodoEnvio)}</strong>
                        <span>${shkEscape(order.direccion)}</span>
                        ${order.dniRecoge ? `<span>Recoge con DNI ${shkEscape(order.dniRecoge)}</span>` : ""}
                    </div>
                    <div class="admin-order-cell">
                        <small>Agencia y seguimiento</small>
                        ${trackingCell(order)}
                    </div>
                </div>
                ${actionsMarkup(order) ? `<div class="order-card-actions admin-order-actions">${actionsMarkup(order)}</div>` : ""}
            </article>
        `;
    }

    function applyFilters() {
        let visible = 0;
        list.querySelectorAll(".js-admin-card").forEach((card) => {
            const okStatus = activeFilter === "todos" || card.dataset.status === activeFilter;
            const okQuery = !query || card.textContent.toLowerCase().includes(query);
            card.style.display = okStatus && okQuery ? "flex" : "none";
            if (okStatus && okQuery) visible++;
        });
        if (countEl) countEl.textContent = `${visible} pedido${visible === 1 ? "" : "s"}`;
        const empty = document.getElementById("adminOrdersEmpty");
        if (empty) empty.hidden = visible > 0;
    }

    function render() {
        const orders = getOrders()
            .filter(Boolean)
            .sort(
                (a, b) =>
                    (ORDER_RANK[a.estado] ?? 9) - (ORDER_RANK[b.estado] ?? 9) ||
                    new Date(b.fecha) - new Date(a.fecha),
            );
        renderKpis(orders);
        list.innerHTML =
            orders.map(cardMarkup).join("") +
            `<div id="adminOrdersEmpty" hidden>${renderEmptyStateMarkup({
                icon: "orders",
                title: "No hay pedidos con ese filtro",
                text: "Prueba con otro estado o borra la búsqueda.",
            })}</div>`;
        applyFilters();
    }

    function openShipModal(order, editMode) {
        const courierId = order.courier || "shalom";
        const destino =
            order.metodoEnvio === "Recojo en agencia"
                ? `Recojo en agencia · ${(order.agencia && order.agencia.ciudad) || ""}`
                : `Domicilio · ${order.distrito || ""}`;
        openAccessibleModal({
            id: "adminShipModal",
            titleId: "adminShipModalTitle",
            contentHtml: `
                <form class="shk-modal-body admin-ship-form" novalidate>
                    <div class="shk-modal-icon-circle">${getSvgIcon("truck", 24)}</div>
                    <h2 id="adminShipModalTitle" class="shk-modal-title">${editMode ? "Corregir código" : "Registrar envío"} #${shkEscape(order.codigo)}</h2>
                    <p class="shk-modal-text">${shkEscape(destino)}. Copia el código de la guía que te dio la agencia; el cliente lo verá en Mis pedidos.</p>
                    <div class="shk-field-card">
                        <span class="shk-field-label" id="adminCourierLabel">Agencia</span>
                        <div class="courier-choice-row" role="radiogroup" aria-labelledby="adminCourierLabel">
                            ${Object.values(COURIERS)
                                .map(
                                    (c) => `
                                <label class="courier-choice">
                                    <input type="radio" name="adminCourier" value="${c.id}" ${c.id === courierId ? "checked" : ""} />
                                    <span><strong>${c.nombre}</strong></span>
                                </label>`,
                                )
                                .join("")}
                        </div>
                    </div>
                    <div class="shk-field-card">
                        <label class="shk-field-label" for="adminTrackingInput">Código de seguimiento</label>
                        <div class="shk-input-box">
                            <input type="text" id="adminTrackingInput" autocomplete="off" placeholder="Ej. SHL-60821447" value="${editMode && order.tracking ? shkEscape(order.tracking.codigo) : ""}" aria-describedby="adminTrackingError" data-modal-initial-focus />
                        </div>
                        <p id="adminTrackingError" class="shk-error-msg" aria-live="polite" hidden></p>
                    </div>
                    <div class="shk-modal-actions shk-modal-actions-row">
                        <button type="button" class="btn btn-outline js-modal-close">Cancelar</button>
                        <button type="submit" class="btn btn-cta">${editMode ? "Guardar código" : "Guardar y marcar en tránsito"}</button>
                    </div>
                </form>
            `,
            onMount: (dialog, closeFn) => {
                const form = dialog.querySelector(".admin-ship-form");
                const input = dialog.querySelector("#adminTrackingInput");
                const err = dialog.querySelector("#adminTrackingError");
                input.addEventListener("input", () => {
                    if (err.hidden) return;
                    input.closest(".shk-field-card").classList.remove("state-error");
                    input.setAttribute("aria-invalid", "false");
                    err.textContent = "";
                    err.hidden = true;
                });
                form.addEventListener("submit", (e) => {
                    e.preventDefault();
                    const value = input.value.trim().toUpperCase();
                    const ok = /^[A-Z0-9-]{6,20}$/.test(value);
                    const card = input.closest(".shk-field-card");
                    card.classList.toggle("state-error", !ok);
                    input.setAttribute("aria-invalid", ok ? "false" : "true");
                    err.textContent = ok ? "" : "Escribe el código tal como aparece en la guía (6 a 20 letras, números o guiones).";
                    err.hidden = ok;
                    if (!ok) {
                        input.focus();
                        return;
                    }
                    const chosen = dialog.querySelector('input[name="adminCourier"]:checked');
                    const fresh = findOrder(order.codigo);
                    if (!fresh) return closeFn();
                    fresh.courier = chosen ? chosen.value : courierId;
                    const now = new Date().toISOString();
                    if (editMode && fresh.tracking) {
                        fresh.tracking.codigo = value;
                    } else {
                        fresh.tracking = {
                            codigo: value,
                            registrado: now,
                            eventos: [{ fecha: now, detalle: getTrackingSteps(fresh)[0] }],
                        };
                        pushHistory(fresh, "enviados");
                    }
                    saveOrder(fresh);
                    closeFn();
                    render();
                    showToast(
                        editMode
                            ? `Código del pedido #${fresh.codigo} actualizado`
                            : `Pedido #${fresh.codigo} en tránsito. El cliente ya ve el código ${value}`,
                    );
                });
            },
        });
    }

    list.addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-code]");
        if (!btn) return;
        const order = findOrder(btn.dataset.code);
        if (!order) return;

        if (btn.classList.contains("js-admin-ship")) {
            openShipModal(order, false);
        } else if (btn.classList.contains("js-admin-edit-code")) {
            openShipModal(order, true);
        } else if (btn.classList.contains("js-admin-ready")) {
            pushHistory(order, "enviados");
            saveOrder(order);
            render();
            showToast(`Pedido #${order.codigo} listo para recojo en el taller`);
        } else if (btn.classList.contains("js-admin-deliver")) {
            pushHistory(order, "entregados");
            saveOrder(order);
            render();
            showToast(`Pedido #${order.codigo} entregado`);
        } else if (btn.classList.contains("js-admin-sync")) {
            const steps = getTrackingSteps(order);
            const t = order.tracking;
            t.eventos = Array.isArray(t.eventos) ? t.eventos : [];
            const now = new Date().toISOString();
            t.consultado = now;
            let msg;
            if (t.eventos.length < steps.length) {
                const next = steps[t.eventos.length];
                t.eventos.push({ fecha: now, detalle: next });
                msg = `${getCourier(order.courier)?.nombre || "Agencia"}: ${next}`;
                if (t.eventos.length === steps.length) pushHistory(order, "entregados");
            } else {
                msg = "La agencia no reporta movimientos nuevos";
            }
            saveOrder(order);
            render();
            showToast(msg);
        } else if (btn.classList.contains("js-admin-cancel")) {
            openAccessibleModal({
                id: "adminCancelModal",
                titleId: "adminCancelModalTitle",
                contentHtml: `
                    <div class="shk-modal-body">
                        <div class="shk-modal-icon-circle shk-modal-icon-danger">${getSvgIcon("alertCircle", 24)}</div>
                        <h2 id="adminCancelModalTitle" class="shk-modal-title">¿Cancelar el pedido #${shkEscape(order.codigo)}?</h2>
                        <p class="shk-modal-text">El cliente lo verá como cancelado en Mis pedidos.</p>
                        <div class="shk-modal-actions shk-modal-actions-row">
                            <button type="button" class="btn btn-outline js-modal-close" data-modal-initial-focus>Mantener pedido</button>
                            <button type="button" class="btn btn-danger-outline js-admin-confirm-cancel">Sí, cancelar</button>
                        </div>
                    </div>
                `,
                onMount: (dialog, closeFn) => {
                    dialog.querySelector(".js-admin-confirm-cancel").addEventListener("click", () => {
                        const fresh = findOrder(order.codigo);
                        if (fresh && fresh.estado === "preparacion") {
                            pushHistory(fresh, "cancelados");
                            saveOrder(fresh);
                        }
                        closeFn();
                        render();
                        showToast(`Pedido #${order.codigo} cancelado`);
                    });
                },
            });
        }
    });

    pills.forEach((pill) => {
        pill.addEventListener("click", () => {
            pills.forEach((p) => {
                p.classList.remove("active");
                p.setAttribute("aria-pressed", "false");
            });
            pill.classList.add("active");
            pill.setAttribute("aria-pressed", "true");
            activeFilter = pill.dataset.filter || "todos";
            applyFilters();
        });
    });
    if (searchInput) {
        searchInput.addEventListener("input", () => {
            query = searchInput.value.trim().toLowerCase();
            applyFilters();
        });
    }
    render();
}

document.addEventListener("DOMContentLoaded", () => {
    if (!AUTH_ALLOWED) return;
    initPageTransitions();
    initNavigation();
    consumeFlashToast();
    renderSessionUserInfo();
    initLoginPage();
    initRegisterPage();
    initWelcomePage();
    initRecoverPage();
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
    initAddressesPage();
    initProfilePage();
    initConfigPage();
    initTrackingCopyButtons();
    initAdminOrdersPage();
});
