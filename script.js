document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------
    // 1. CONTROLADOR DE PESTAÑAS PRINCIPALES
    // ----------------------------------------
    const selectorButtons = document.querySelectorAll('.selector-btn');
    const viewSections = document.querySelectorAll('.view-section');

    selectorButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetId = button.getAttribute('data-target');
            
            // Toggle active button
            selectorButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Toggle active section
            viewSections.forEach(section => {
                section.classList.remove('active');
                if (section.id === targetId) {
                    section.classList.add('active');
                }
            });
        });
    });

    // ----------------------------------------
    // 2. BASE DE DATOS DE LA ESTRUCTURA WEB
    // ----------------------------------------
    const sitemapData = {
        'home-root': {
            title: 'Sitio Web Principal',
            subtitle: 'Estructura General',
            description: `
                <p>El portal web de <strong>Talento 90 Elite</strong> está estructurado como una Single Page Application (Web de página única) o Multi-Página limpia, orientada a la conversión rápida (registro de alumnos) y la entrega de información clave a padres y atletas.</p>
                <p>Cuenta con un sistema de navegación flotante permanente y 6 secciones principales que garantizan una experiencia de usuario fluida.</p>
            `,
            options: [
                { name: 'Navegación Permanente', desc: 'Menú superior responsive con acceso directo a inscripciones.' },
                { name: 'Embudo de Ventas / Captación', desc: 'Enfoque constante para agendar entrenamientos de prueba gratis.' },
                { name: 'Modo Oscuro Deportivo', desc: 'Estética futurista en tonos azul profundo y acentos verde volt.' }
            ]
        },
        'nav-inicio': {
            title: '1. Página de Inicio (Home)',
            subtitle: 'Primer Contacto y Atracción',
            description: `
                <p>Es la portada principal del sitio web. Su objetivo es generar impacto inmediato mediante el slogan "Forjando el Talento de Élite" y comunicar la propuesta de valor de la academia de manera clara y rápida.</p>
                <p>Integra botones de acción inmediata para nuevos prospectos que deseen información o registrarse directamente.</p>
            `,
            options: [
                { name: 'Banner Hero', desc: 'Título llamativo, mensaje motivacional e imagen/vídeo de fondo de alto impacto.' },
                { name: 'Llamados a la Acción (CTA)', desc: 'Botones destacados para "Inscribirse" o "Ver Filosofía".' },
                { name: 'Inscripciones Abiertas', desc: 'Etiquetas dinámicas que anuncian la temporada actual.' }
            ]
        },
        'nav-nosotros': {
            title: '2. Nosotros (Filosofía)',
            subtitle: 'Valores e Identidad',
            description: `
                <p>Sección dedicada a explicar el concepto e identidad detrás del nombre. Detalla que la fórmula del deportista de élite se compone de un 10% de talento innato y un 90% de disciplina y perseverancia.</p>
                <p>Ayuda a generar confianza mostrando los pilares metodológicos de la academia.</p>
            `,
            options: [
                { name: 'Métrica 10% / 90%', desc: 'Infografía o bloques visuales destacando Talento vs. Disciplina.' },
                { name: 'Propuesta de Valor', desc: 'Explicación del método de entrenamiento táctico-mental.' },
                { name: 'Pilares Académicos', desc: 'Lista de beneficios: entrenadores licenciados, nutrición y psicología deportiva.' }
            ]
        },
        'nav-categorias': {
            title: '3. Categorías de Formación',
            subtitle: 'Programas por Edades',
            description: `
                <p>Muestra detalladamente cómo se estructuran los grupos de alumnos de acuerdo a su edad y etapa de desarrollo deportivo. Permite a los padres identificar inmediatamente el grupo correspondiente para sus hijos.</p>
            `,
            options: [
                { name: 'Sub-10 (Infantil)', desc: 'Enfoque en desarrollo psicomotriz, técnicas básicas y juego lúdico.' },
                { name: 'Sub-13 (Junior)', desc: 'Desarrollo de habilidades técnicas individuales y tácticas básicas.' },
                { name: 'Sub-15 (Cadetes)', desc: 'Perfeccionamiento táctico, resistencia física y competencias oficiales.' },
                { name: 'Sub-17 (Elite Pro)', desc: 'Alto rendimiento, visores profesionales y preparación física avanzada.' }
            ]
        },
        'nav-horarios': {
            title: '4. Horarios y Sedes',
            subtitle: 'Logística y Operaciones',
            description: `
                <p>Facilita la información de cuándo y dónde se realizan los entrenamientos. Cuenta con un selector de días para no saturar de información al usuario y mostrar ordenadamente los turnos.</p>
            `,
            options: [
                { name: 'Selector de Días', desc: 'Pestañas interactivas (Lun/Mié, Mar/Jue, Sábados) para filtrar horarios.' },
                { name: 'Ubicación Sede', desc: 'Dirección física detallada e integración futura de Google Maps.' },
                { name: 'Turnos y Horas', desc: 'Detalle de la hora exacta de entrada y salida por categoría.' }
            ]
        },
        'nav-galeria': {
            title: '5. Galería de Logros',
            subtitle: 'Evidencia Social y Comunidad',
            description: `
                <p>Muestra fotos y videos de los entrenamientos cotidianos, los partidos oficiales, copas ganadas y eventos especiales de la academia.</p>
                <p>Funciona como prueba social clave para convencer a nuevos alumnos de que forman parte de una comunidad ganadora y estructurada.</p>
            `,
            options: [
                { name: 'Galería Multimedia', desc: 'Cuadrícula visual interactiva con imágenes y vídeos de torneos.' },
                { name: 'Caja de Luz (Lightbox)', desc: 'Visualización ampliada al hacer clic en cualquier foto.' },
                { name: 'Logros y Palmarés', desc: 'Espacio para trofeos e hitos importantes de la academia.' }
            ]
        },
        'nav-contacto': {
            title: '6. Inscripciones y Contacto',
            subtitle: 'Conversión y Registro',
            description: `
                <p>Es la sección más importante para el negocio de la academia. Contiene el formulario digital donde los interesados envían sus datos de preinscripción directamente.</p>
                <p>También incluye datos de comunicación directa como WhatsApp, correo oficial y sedes físicas.</p>
            `,
            options: [
                { name: 'Formulario de Preinscripción', desc: 'Campos para el nombre del alumno, edad, apoderado, celular y categoría.' },
                { name: 'Contacto WhatsApp', desc: 'Acceso directo a chat con asesores de admisiones.' },
                { name: 'Redes Sociales', desc: 'Accesos a las cuentas oficiales de la academia (Facebook, Instagram, YouTube).' }
            ]
        }
    };

    // ----------------------------------------
    // 3. INTERACTIVIDAD DEL MAPA DEL SITIO
    // ----------------------------------------
    const nodes = document.querySelectorAll('.node');
    const infoTitle = document.getElementById('info-title');
    const infoSubtitle = document.getElementById('info-subtitle');
    const infoBody = document.getElementById('info-body');
    const optionsList = document.getElementById('options-list');

    const updateDetailPanel = (nodeKey) => {
        const data = sitemapData[nodeKey];
        if (!data) return;

        // Animar cambio de información
        const infoBox = document.querySelector('.info-box');
        infoBox.style.opacity = 0;
        infoBox.style.transform = 'translateY(10px)';

        setTimeout(() => {
            infoTitle.textContent = data.title;
            infoSubtitle.textContent = data.subtitle;
            infoBody.innerHTML = data.description;

            // Rellenar sub-opciones
            optionsList.innerHTML = '';
            data.options.forEach(opt => {
                const item = document.createElement('div');
                item.className = 'option-item';
                item.innerHTML = `
                    <div class="option-icon">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    </div>
                    <div class="option-content">
                        <span class="option-name">${opt.name}</span>
                        <span class="option-desc">${opt.desc}</span>
                    </div>
                `;
                optionsList.appendChild(item);
            });

            infoBox.style.opacity = 1;
            infoBox.style.transform = 'translateY(0)';
        }, 150);
    };

    nodes.forEach(node => {
        node.addEventListener('click', () => {
            nodes.forEach(n => n.classList.remove('selected'));
            node.classList.add('selected');
            
            const nodeKey = node.getAttribute('data-node');
            updateDetailPanel(nodeKey);
        });
    });

    // Cargar información inicial de la raíz
    updateDetailPanel('home-root');

    // ----------------------------------------
    // 4. INTERACTIVIDAD DE HORARIOS (MAQUETA)
    // ----------------------------------------
    const scheduleData = {
        'lunes-miercoles': [
            { time: '16:00 - 17:30', cat: 'Sub-10 / Infantil', loc: 'Estadio Municipal de Cajaruro - Campo A' },
            { time: '17:30 - 19:00', cat: 'Sub-13 / Junior', loc: 'Estadio Municipal de Cajaruro - Campo A' },
            { time: '19:00 - 20:30', cat: 'Sub-15 / Cadetes', loc: 'Estadio Municipal de Cajaruro - Campo B' }
        ],
        'martes-jueves': [
            { time: '16:00 - 17:30', cat: 'Sub-13 / Junior', loc: 'Estadio Municipal de Cajaruro - Campo A' },
            { time: '17:30 - 19:30', cat: 'Sub-17 / Elite Pro', loc: 'Estadio Municipal de Cajaruro - Campo B' },
            { time: '19:30 - 21:00', cat: 'Entrenamiento Arqueros', loc: 'Estadio Municipal de Cajaruro - Campo A' }
        ],
        'sabados': [
            { time: '08:00 - 10:00', cat: 'Sub-10 / Infantil (Clínica)', loc: 'Estadio Municipal de Cajaruro - Campo A' },
            { time: '10:00 - 12:00', cat: 'Sub-13 y Sub-15 (Amistosos)', loc: 'Estadio Municipal de Cajaruro - Campo A y B' },
            { time: '14:00 - 16:30', cat: 'Sub-17 Elite Pro (Táctico)', loc: 'Estadio Municipal de Cajaruro - Principal' }
        ]
    };

    const schedTabBtns = document.querySelectorAll('.sched-tab-btn');
    const scheduleContent = document.getElementById('schedule-content');
    const currentDayLabel = document.getElementById('current-day-label');

    const updateSchedule = (dayKey) => {
        const dayLabelText = {
            'lunes-miercoles': 'Lunes y Miércoles',
            'martes-jueves': 'Martes y Jueves',
            'sabados': 'Sábados'
        };

        currentDayLabel.textContent = `Entrenamientos: ${dayLabelText[dayKey]}`;
        scheduleContent.innerHTML = '';

        const items = scheduleData[dayKey];
        items.forEach(item => {
            const div = document.createElement('div');
            div.className = 'schedule-item';
            div.innerHTML = `
                <div class="sched-time">${item.time}</div>
                <div class="sched-info">
                    <span class="sched-cat">${item.cat}</span>
                    <span class="sched-loc">${item.loc}</span>
                </div>
            `;
            scheduleContent.appendChild(div);
        });
    };

    schedTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            schedTabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const dayKey = btn.getAttribute('data-day');
            updateSchedule(dayKey);
        });
    });

    // Iniciar con Lunes y Miércoles
    updateSchedule('lunes-miercoles');

    // ----------------------------------------
    // 5. NAVEGACIÓN Y SCROLL SUAVE (MAQUETA)
    // ----------------------------------------
    const scrollRegisterBtns = document.querySelectorAll('.scroll-to-register');
    const scrollAboutBtns = document.querySelectorAll('.scroll-to-about');
    const registerSection = document.getElementById('m-contacto');
    const aboutSection = document.getElementById('m-nosotros');

    scrollRegisterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            registerSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

    scrollAboutBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            aboutSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

    // Resaltar sección activa en menú de la maqueta al hacer scroll
    const mockupNavItems = document.querySelectorAll('.mockup-menu-item');
    const mockupSections = document.querySelectorAll('.mockup-preview-container section');
    const previewContainer = document.querySelector('.mockup-preview-container');

    // En una Single Page Application real, esto se hace con scroll de ventana.
    // Como esta maqueta está contenida en un div con scroll (opcional), permitimos el scroll normal de la página.
    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        const scrollPosition = window.scrollY + 200; // Offset

        mockupSections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        if (currentSectionId) {
            mockupNavItems.forEach(item => {
                item.classList.remove('active');
                const link = item.querySelector('a');
                if (link.getAttribute('href') === `#${currentSectionId}`) {
                    item.classList.add('active');
                }
            });
        }
    });

    // ----------------------------------------
    // 6. ENVÍO DE FORMULARIO CON NOTIFICACIÓN TOAST
    // ----------------------------------------
    const registrationForm = document.getElementById('registration-form');
    const toastMsg = document.getElementById('toast-msg');

    registrationForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Mostrar notificación de éxito
        toastMsg.classList.add('show');

        // Limpiar formulario
        registrationForm.reset();

        // Ocultar notificación después de 4 segundos
        setTimeout(() => {
            toastMsg.classList.remove('show');
        }, 4000);
    });
});
