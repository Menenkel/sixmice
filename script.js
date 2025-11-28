// Adventure Stories - Interactive Reading App
class AdventureStories {
    constructor() {
        this.selectedTopic = null;
        this.selectedCharacter = null;
        this.selectedLanguage = null;
        this.selectedCapitals = null;
        this.currentStory = '';
        this.storyProgress = 0;
        this.chapterCount = 1;
        this.storiesRead = parseInt(localStorage.getItem('storiesRead') || '0');
        this.apiKey = localStorage.getItem('openai_api_key') || '';
        this.currentStoryCompleted = false;
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateStoriesCount();
        this.initializeLucideIcons();
        
        // Check if API key exists
        if (!this.apiKey) {
            this.promptForApiKey();
        }
    }

    initializeLucideIcons() {
        // Initialize Lucide icons
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    }

    promptForApiKey() {
        const modal = document.createElement('div');
        modal.className = 'fixed inset-0 bg-black/50 flex items-center justify-center z-50';
        modal.innerHTML = `
            <div class="bg-white rounded-2xl p-8 max-w-md mx-4">
                <h3 class="text-2xl font-bold mb-4">🔑 API Key Required</h3>
                <p class="text-gray-600 mb-4">To generate stories, please enter your OpenAI API key:</p>
                <input type="password" id="apiKeyInput" class="w-full p-3 border rounded-lg mb-4" placeholder="sk-...">
                <div class="flex space-x-3">
                    <button id="saveApiKey" class="bg-blue-500 text-white px-4 py-2 rounded-lg flex-1">Save</button>
                    <button id="skipApiKey" class="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg">Demo Mode</button>
                </div>
                <p class="text-xs text-gray-500 mt-2">Your API key is stored locally and never shared.</p>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        document.getElementById('saveApiKey').onclick = () => {
            const key = document.getElementById('apiKeyInput').value.trim();
            if (key) {
                localStorage.setItem('openai_api_key', key);
                this.apiKey = key;
            }
            document.body.removeChild(modal);
        };
        
        document.getElementById('skipApiKey').onclick = () => {
            document.body.removeChild(modal);
        };
    }

    setupEventListeners() {
        // Topic selection
        document.querySelectorAll('.topic-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.topic-btn').forEach(b => b.classList.remove('ring-4', 'ring-blue-300'));
                btn.classList.add('ring-4', 'ring-blue-300');
                this.selectedTopic = btn.dataset.topic;
                this.checkStartButton();
            });
        });

        // Character selection
        document.querySelectorAll('.character-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.character-btn').forEach(b => b.classList.remove('ring-4', 'ring-blue-300'));
                btn.classList.add('ring-4', 'ring-blue-300');
                this.selectedCharacter = btn.dataset.character; // 'noam' or 'vincent'
                this.checkStartButton();
            });
        });

        // Language selection
        document.querySelectorAll('.language-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.language-btn').forEach(b => b.classList.remove('ring-4', 'ring-blue-300'));
                btn.classList.add('ring-4', 'ring-blue-300');
                this.selectedLanguage = btn.dataset.language; // 'english', 'spanish', or 'german'
                this.translateInterface();
                this.checkStartButton();
            });
        });

        // Capital letters selection
        document.querySelectorAll('.capitals-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.capitals-btn').forEach(b => b.classList.remove('ring-4', 'ring-blue-300'));
                btn.classList.add('ring-4', 'ring-blue-300');
                this.selectedCapitals = btn.dataset.capitals; // 'normal' or 'uppercase'
                this.checkStartButton();
            });
        });

        // Start story button
        document.getElementById('startStoryBtn').addEventListener('click', () => {
            this.startStory();
        });

        // Back button
        document.getElementById('backBtn').addEventListener('click', () => {
            this.showWelcomeScreen();
        });

        // New story button
        document.getElementById('newStoryBtn').addEventListener('click', () => {
            this.resetStory();
            this.showWelcomeScreen();
        });
    }

    checkStartButton() {
        const startBtn = document.getElementById('startStoryBtn');
        if (this.selectedTopic && this.selectedCharacter && this.selectedLanguage && this.selectedCapitals) {
            startBtn.disabled = false;
            startBtn.classList.remove('opacity-50', 'cursor-not-allowed');
        } else {
            startBtn.disabled = true;
            startBtn.classList.add('opacity-50', 'cursor-not-allowed');
        }
    }

    translateInterface() {
        const translations = {
            english: {
                mainTitle: "Stories for Noam and Vincent",
                mainSubtitle: "Choose your adventure and let's create an amazing story together!",
                languageTitle: "Choose Language:",
                topicTitle: "Choose Your Topic:",
                characterTitle: "Choose Your Character:",
                textStyleTitle: "Text Style:",
                normalText: "Normal Text",
                capitalText: "CAPITAL LETTERS",
                startButtonText: "Start My Adventure! ✨",
                topics: {
                    cars: "Cars",
                    dinosaurs: "Dinosaurs",
                    space: "Space",
                    pirates: "Pirates",
                    magic: "Magic",
                    animals: "Animals",
                    underwater: "Underwater",
                    monsters: "Monsters"
                }
            },
            spanish: {
                mainTitle: "Historias para Noam y Vincent",
                mainSubtitle: "¡Elige tu aventura y creemos una historia increíble juntos!",
                languageTitle: "Elige Idioma:",
                topicTitle: "Elige Tu Tema:",
                characterTitle: "Elige Tu Personaje:",
                textStyleTitle: "Estilo de Texto:",
                normalText: "Texto Normal",
                capitalText: "LETRAS MAYÚSCULAS",
                startButtonText: "¡Comenzar Mi Aventura! ✨",
                topics: {
                    cars: "Carros",
                    dinosaurs: "Dinosaurios",
                    space: "Espacio",
                    pirates: "Piratas",
                    magic: "Magia",
                    animals: "Animales",
                    underwater: "Bajo el Agua",
                    monsters: "Monstruos"
                }
            },
            german: {
                mainTitle: "Geschichten für Noam und Vincent",
                mainSubtitle: "Wähle dein Abenteuer und lass uns zusammen eine tolle Geschichte erschaffen!",
                languageTitle: "Sprache Wählen:",
                topicTitle: "Wähle Dein Thema:",
                characterTitle: "Wähle Deinen Charakter:",
                textStyleTitle: "Textstil:",
                normalText: "Normaler Text",
                capitalText: "GROßBUCHSTABEN",
                startButtonText: "Mein Abenteuer Beginnen! ✨",
                topics: {
                    cars: "Autos",
                    dinosaurs: "Dinosaurier",
                    space: "Weltraum",
                    pirates: "Piraten",
                    magic: "Magie",
                    animals: "Tiere",
                    underwater: "Unterwasser",
                    monsters: "Monster"
                }
            }
        };

        const lang = this.selectedLanguage || 'english';
        const t = translations[lang];

        // Update main titles
        document.getElementById('mainTitle').textContent = t.mainTitle;
        document.getElementById('mainSubtitle').textContent = t.mainSubtitle;
        document.getElementById('languageTitle').textContent = t.languageTitle;
        document.getElementById('topicTitle').textContent = t.topicTitle;
        document.getElementById('characterTitle').textContent = t.characterTitle;
        document.getElementById('textStyleTitle').textContent = t.textStyleTitle;
        document.getElementById('normalText').textContent = t.normalText;
        document.getElementById('capitalText').textContent = t.capitalText;
        document.getElementById('startButtonText').textContent = t.startButtonText;

        // Update topic labels
        Object.keys(t.topics).forEach(topic => {
            const element = document.getElementById(`topic-${topic}`);
            if (element) {
                element.textContent = t.topics[topic];
            }
        });
    }

    async startStory() {
        this.showStoryScreen();
        this.showLoading();
        
        try {
            const initialStory = await this.generateStorySegment(true);
            this.displayStorySegment(initialStory);
        } catch (error) {
            console.error('Error starting story:', error);
            this.displayDemoStory();
        }
    }

    async generateStorySegment(isInitial = false, choice = null) {
        if (!this.apiKey) {
            return this.getDemoStory(isInitial, choice);
        }

        const prompt = isInitial 
            ? this.getInitialPrompt()
            : this.getContinuationPrompt(choice);

        try {
            const response = await fetch('https://api.openai.com/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${this.apiKey}`
                },
                body: JSON.stringify({
                    model: 'gpt-3.5-turbo',
                    messages: [
                        {
                            role: 'system',
                            content: 'You are a creative storyteller for children aged 6-8. Create engaging, age-appropriate stories with simple vocabulary. Always end story segments with exactly 2 choices for the reader to make. Format your response as: STORY: [story text] CHOICES: 1. [choice 1] 2. [choice 2]'
                        },
                        {
                            role: 'user',
                            content: prompt
                        }
                    ],
                    max_tokens: 300,
                    temperature: 0.8
                })
            });

            if (!response.ok) {
                throw new Error('API request failed');
            }

            const data = await response.json();
            return this.parseStoryResponse(data.choices[0].message.content);
        } catch (error) {
            console.error('API Error:', error);
            return this.getDemoStory(isInitial, choice);
        }
    }

    getInitialPrompt() {
        const characterMap = {
            'noam': 'a brave young boy named Noam',
            'vincent': 'a clever young boy named Vincent'
        };

        // Add randomization elements to ensure unique stories
        const randomElements = [
            'mysterious', 'magical', 'ancient', 'hidden', 'enchanted', 'secret', 'forgotten', 'legendary', 'glowing', 'floating', 'singing', 'dancing'
        ];
        const randomSettings = [
            'forest', 'castle', 'cave', 'island', 'mountain', 'valley', 'city', 'village', 'library', 'playground', 'garden', 'treehouse', 'beach', 'meadow'
        ];
        const storyStarters = [
            'discovers', 'finds', 'stumbles upon', 'is invited to', 'dreams about', 'receives a map to', 'hears a legend about', 'follows a trail to'
        ];
        const randomElement = randomElements[Math.floor(Math.random() * randomElements.length)];
        const randomSetting = randomSettings[Math.floor(Math.random() * randomSettings.length)];
        const randomStarter = storyStarters[Math.floor(Math.random() * storyStarters.length)];
        const storyId = Date.now(); // Unique timestamp for each story

        let languageInstructions;
        if (this.selectedLanguage === 'spanish') {
            languageInstructions = 'Write the story in Latin American Spanish (Colombian dialect). Use simple vocabulary appropriate for children learning Spanish. Format your response as: HISTORIA: [story text] OPCIONES: 1. [choice 1] 2. [choice 2]';
        } else if (this.selectedLanguage === 'german') {
            languageInstructions = 'Write the story in German. Use simple vocabulary appropriate for children learning German. Format your response as: GESCHICHTE: [story text] AUSWAHL: 1. [choice 1] 2. [choice 2]';
        } else {
            languageInstructions = 'Write the story in English. Format your response as: STORY: [story text] CHOICES: 1. [choice 1] 2. [choice 2]';
        }

        return `Create a completely unique ${this.selectedTopic} adventure story for children (Story ID: ${storyId}). The main character is ${characterMap[this.selectedCharacter]} who ${randomStarter} something ${randomElement} in a ${randomSetting}. Make it engaging, original, and age-appropriate for 6-8 year olds. Include 2-3 sentences of story, then provide exactly 2 choices for what happens next. Ensure this story is different from any previous stories. ${languageInstructions}`;
    }

    getContinuationPrompt(choice) {
        let languageInstructions;
        if (this.selectedLanguage === 'spanish') {
            languageInstructions = 'Continue in Latin American Spanish (Colombian dialect). Use simple vocabulary. Format as: HISTORIA: [story text] OPCIONES: 1. [choice 1] 2. [choice 2]';
        } else if (this.selectedLanguage === 'german') {
            languageInstructions = 'Continue in German. Use simple vocabulary. Format as: GESCHICHTE: [story text] AUSWAHL: 1. [choice 1] 2. [choice 2]';
        } else {
            languageInstructions = 'Continue in English. Format as: STORY: [story text] CHOICES: 1. [choice 1] 2. [choice 2]';
        }

        // Add math challenges based on character (30% chance)
        let mathInstructions = '';
        if (Math.random() < 0.3) {
            const maxNumber = this.selectedCharacter === 'vincent' ? 10 : 20;
            mathInstructions = ` Sometimes include simple math problems in the choices (addition/subtraction up to ${maxNumber}) that the character needs to solve to proceed, like "Count 5 + 3 magical stones" or "Take away 7 - 2 enchanted items".`;
        }

        return `Continue this story based on the choice: "${choice}". Keep it exciting and age-appropriate for 6-8 year olds. Write 2-3 sentences continuing the adventure, then provide exactly 2 new choices for what happens next.${mathInstructions} ${languageInstructions} Previous story context: ${this.currentStory}`;
    }

    parseStoryResponse(response) {
        // Try Spanish format first
        let storyMatch = response.match(/HISTORIA:\s*(.*?)\s*OPCIONES:/s);
        let choicesMatch = response.match(/OPCIONES:\s*1\.\s*(.*?)\s*2\.\s*(.*?)$/s);
        
        // If not Spanish, try German format
        if (!storyMatch || !choicesMatch) {
            storyMatch = response.match(/GESCHICHTE:\s*(.*?)\s*AUSWAHL:/s);
            choicesMatch = response.match(/AUSWAHL:\s*1\.\s*(.*?)\s*2\.\s*(.*?)$/s);
        }
        
        // If not German, try English format
        if (!storyMatch || !choicesMatch) {
            storyMatch = response.match(/STORY:\s*(.*?)\s*CHOICES:/s);
            choicesMatch = response.match(/CHOICES:\s*1\.\s*(.*?)\s*2\.\s*(.*?)$/s);
        }

        if (storyMatch && choicesMatch) {
            return {
                story: storyMatch[1].trim(),
                choices: [
                    choicesMatch[1].trim(),
                    choicesMatch[2].trim()
                ]
            };
        }

        // Fallback parsing
        const lines = response.split('\n').filter(line => line.trim());
        const story = lines.slice(0, -2).join(' ');
        const choices = lines.slice(-2).map(line => line.replace(/^\d+\.\s*/, ''));

        let fallbackText, fallbackChoices;
        if (this.selectedLanguage === 'spanish') {
            fallbackText = 'La aventura continúa...';
            fallbackChoices = ['Continuar la aventura', 'Intentar algo diferente'];
        } else if (this.selectedLanguage === 'german') {
            fallbackText = 'Das Abenteuer geht weiter...';
            fallbackChoices = ['Das Abenteuer fortsetzen', 'Etwas anderes versuchen'];
        } else {
            fallbackText = 'The adventure continues...';
            fallbackChoices = ['Continue the adventure', 'Try something different'];
        }

        return {
            story: story || fallbackText,
            choices: choices.length === 2 ? choices : fallbackChoices
        };
    }

    getDemoStory(isInitial, choice) {
        const demoStories = {
            english: {
                dinosaurs: {
                    initial: {
                        story: "You discover a hidden valley where dinosaurs still live! A friendly Triceratops approaches you with curious eyes. The ground shakes as more dinosaurs gather around.",
                        choices: ["Offer the Triceratops some berries from your backpack", "Slowly back away and climb a nearby tree"]
                    },
                    continue: [
                        {
                            story: "The Triceratops happily munches the berries and becomes your friend! It offers you a ride on its back to explore the valley. You see a sparkling cave guarded by 4 + 3 friendly baby dinosaurs.",
                            choices: ["Count the 7 baby dinosaurs and enter the cave", "Ask to meet the other dinosaurs first"]
                        },
                        {
                            story: "From the tree, you watch the dinosaurs play together. A small Compsognathus climbs up to sit beside you. It chirps and points toward a hidden path.",
                            choices: ["Follow the small dinosaur down the path", "Stay in the tree and observe more"]
                        }
                    ]
                },
                space: {
                    initial: {
                        story: "Your rocket ship lands on a colorful alien planet! Strange purple plants glow around you, and you hear friendly beeping sounds. A small robot rolls up to greet you.",
                        choices: ["Follow the robot to its home", "Explore the glowing plants first"]
                    },
                    continue: [
                        {
                            story: "The robot leads you to an amazing crystal city! Friendly aliens wave from floating platforms. They offer you a special space fruit that glows like a star.",
                            choices: ["Try the magical space fruit", "Ask for a tour of their city first"]
                        },
                        {
                            story: "The plants sing beautiful melodies when you touch them! Each one plays a different note. You discover they're trying to teach you an alien song.",
                            choices: ["Learn the complete alien song", "Bring the robot over to hear the music"]
                        }
                    ]
                },
                cars: {
                    initial: {
                        story: "You find yourself in a magical garage where cars can talk! A bright red race car with friendly headlight eyes rolls up to you. It beeps excitedly and wants to show you something amazing.",
                        choices: ["Jump in for a ride around the track", "Ask to meet the other talking cars first"]
                    },
                    continue: [
                        {
                            story: "The race car zooms around the track with you! You see a mysterious tunnel that glows with rainbow colors. The car says it leads to a secret racing world.",
                            choices: ["Drive through the rainbow tunnel", "Stop to explore the pit stop area"]
                        },
                        {
                            story: "You meet a wise old truck, a speedy motorcycle, and a friendly school bus! They all want to teach you their special driving tricks and show you their favorite places.",
                            choices: ["Learn racing tricks from the motorcycle", "Go on an adventure with the school bus"]
                        }
                    ]
                },
                monsters: {
                    initial: {
                        story: "You discover a friendly monster village hidden in the clouds! A fluffy purple monster with big kind eyes waves at you. The monsters here are nothing like the scary stories - they love to play and laugh!",
                        choices: ["Join the purple monster for a cloud-hopping game", "Ask to meet the monster village chief"]
                    },
                    continue: [
                        {
                            story: "You bounce from cloud to cloud with your new monster friend! The purple monster shows you how to make rainbow bridges between clouds. You see a sparkling castle made of cotton candy in the distance.",
                            choices: ["Visit the cotton candy castle", "Learn more cloud-hopping tricks"]
                        },
                        {
                            story: "The village chief is a wise old monster with a crown of stars! She tells you about the monster's special power to turn bad dreams into good ones. She offers to teach you this magical skill.",
                            choices: ["Learn the dream-changing magic", "Ask to help other children with bad dreams"]
                        }
                    ]
                }
            },
            spanish: {
                dinosaurs: {
                    initial: {
                        story: "¡Descubres un valle escondido donde todavía viven dinosaurios! Un Triceratops amigable se acerca a ti con ojos curiosos. El suelo tiembla mientras más dinosaurios se reúnen alrededor.",
                        choices: ["Ofrecer al Triceratops algunas bayas de tu mochila", "Retroceder lentamente y trepar a un árbol cercano"]
                    },
                    continue: [
                        {
                            story: "¡El Triceratops come felizmente las bayas y se convierte en tu amigo! Te ofrece un paseo en su espalda para explorar el valle. Ves una cueva brillante a lo lejos.",
                            choices: ["Montar hacia la cueva misteriosa", "Pedir conocer a los otros dinosaurios primero"]
                        },
                        {
                            story: "Desde el árbol, observas a los dinosaurios jugar juntos. Un pequeño Compsognathus trepa para sentarse a tu lado. Chirría y señala hacia un sendero escondido.",
                            choices: ["Seguir al pequeño dinosaurio por el sendero", "Quedarse en el árbol y observar más"]
                        }
                    ]
                },
                space: {
                    initial: {
                        story: "¡Tu nave espacial aterriza en un planeta alienígena colorido! Plantas púrpuras extrañas brillan a tu alrededor, y escuchas sonidos amigables de pitidos. Un pequeño robot rueda hacia ti para saludarte.",
                        choices: ["Seguir al robot a su casa", "Explorar las plantas brillantes primero"]
                    },
                    continue: [
                        {
                            story: "¡El robot te lleva a una ciudad de cristal increíble! Alienígenas amigables saludan desde plataformas flotantes. Te ofrecen una fruta espacial especial que brilla como una estrella.",
                            choices: ["Probar la fruta espacial mágica", "Pedir un tour de su ciudad primero"]
                        },
                        {
                            story: "¡Las plantas cantan melodías hermosas cuando las tocas! Cada una toca una nota diferente. Descubres que están tratando de enseñarte una canción alienígena.",
                            choices: ["Aprender la canción alienígena completa", "Traer al robot para escuchar la música"]
                        }
                    ]
                },
                cars: {
                    initial: {
                        story: "¡Te encuentras en un garaje mágico donde los carros pueden hablar! Un carro de carreras rojo brillante con ojos de faros amigables rueda hacia ti. Pita emocionado y quiere mostrarte algo increíble.",
                        choices: ["Saltar adentro para un paseo por la pista", "Pedir conocer a los otros carros que hablan primero"]
                    },
                    continue: [
                        {
                            story: "¡El carro de carreras acelera por la pista contigo! Ves un túnel misterioso que brilla con colores del arcoíris. El carro dice que lleva a un mundo secreto de carreras.",
                            choices: ["Manejar a través del túnel del arcoíris", "Parar para explorar el área de boxes"]
                        },
                        {
                            story: "¡Conoces a un camión viejo y sabio, una motocicleta veloz, y un autobús escolar amigable! Todos quieren enseñarte sus trucos especiales de manejo y mostrarte sus lugares favoritos.",
                            choices: ["Aprender trucos de carreras de la motocicleta", "Ir en una aventura con el autobús escolar"]
                        }
                    ]
                },
                monsters: {
                    initial: {
                        story: "¡Descubres un pueblo de monstruos amigables escondido en las nubes! Un monstruo púrpura esponjoso con ojos grandes y bondadosos te saluda. Los monstruos aquí no son como los cuentos de miedo - ¡les encanta jugar y reír!",
                        choices: ["Unirte al monstruo púrpura para un juego de saltar nubes", "Pedir conocer al jefe del pueblo de monstruos"]
                    },
                    continue: [
                        {
                            story: "¡Saltas de nube en nube con tu nuevo amigo monstruo! El monstruo púrpura te enseña cómo hacer puentes arcoíris entre las nubes. Ves un castillo brillante hecho de algodón de azúcar a lo lejos.",
                            choices: ["Visitar el castillo de algodón de azúcar", "Aprender más trucos de saltar nubes"]
                        },
                        {
                            story: "¡La jefa del pueblo es una monstrua sabia y vieja con una corona de estrellas! Te cuenta sobre el poder especial de los monstruos para convertir pesadillas en sueños bonitos. Te ofrece enseñarte esta habilidad mágica.",
                            choices: ["Aprender la magia de cambiar sueños", "Pedir ayudar a otros niños con pesadillas"]
                        }
                    ]
                }
            },
            german: {
                dinosaurs: {
                    initial: {
                        story: "Du entdeckst ein verstecktes Tal, wo Dinosaurier noch leben! Ein freundlicher Triceratops kommt mit neugierigen Augen zu dir. Der Boden bebt, während sich mehr Dinosaurier um dich versammeln.",
                        choices: ["Dem Triceratops einige Beeren aus deinem Rucksack anbieten", "Langsam zurückweichen und auf einen nahen Baum klettern"]
                    },
                    continue: [
                        {
                            story: "Der Triceratops kaut fröhlich die Beeren und wird dein Freund! Er bietet dir eine Fahrt auf seinem Rücken an, um das Tal zu erkunden. Du siehst eine funkelnde Höhle in der Ferne.",
                            choices: ["Zur geheimnisvollen Höhle reiten", "Darum bitten, zuerst die anderen Dinosaurier zu treffen"]
                        },
                        {
                            story: "Vom Baum aus beobachtest du, wie die Dinosaurier zusammen spielen. Ein kleiner Compsognathus klettert zu dir hoch und setzt sich neben dich. Er zwitschert und zeigt auf einen versteckten Pfad.",
                            choices: ["Dem kleinen Dinosaurier den Pfad entlang folgen", "Im Baum bleiben und mehr beobachten"]
                        }
                    ]
                },
                space: {
                    initial: {
                        story: "Dein Raumschiff landet auf einem bunten Alien-Planeten! Seltsame lila Pflanzen leuchten um dich herum, und du hörst freundliche Pieptöne. Ein kleiner Roboter rollt zu dir, um dich zu begrüßen.",
                        choices: ["Dem Roboter zu seinem Zuhause folgen", "Zuerst die leuchtenden Pflanzen erkunden"]
                    },
                    continue: [
                        {
                            story: "Der Roboter führt dich zu einer erstaunlichen Kristallstadt! Freundliche Aliens winken von schwebenden Plattformen. Sie bieten dir eine besondere Weltraumfrucht an, die wie ein Stern leuchtet.",
                            choices: ["Die magische Weltraumfrucht probieren", "Zuerst um eine Tour durch ihre Stadt bitten"]
                        },
                        {
                            story: "Die Pflanzen singen wunderschöne Melodien, wenn du sie berührst! Jede spielt eine andere Note. Du entdeckst, dass sie versuchen, dir ein Alien-Lied beizubringen.",
                            choices: ["Das vollständige Alien-Lied lernen", "Den Roboter herbringen, um die Musik zu hören"]
                        }
                    ]
                },
                cars: {
                    initial: {
                        story: "Du findest dich in einer magischen Garage wieder, wo Autos sprechen können! Ein leuchtend roter Rennwagen mit freundlichen Scheinwerfer-Augen rollt zu dir. Er hupt aufgeregt und möchte dir etwas Erstaunliches zeigen.",
                        choices: ["Für eine Fahrt um die Rennstrecke einsteigen", "Darum bitten, zuerst die anderen sprechenden Autos zu treffen"]
                    },
                    continue: [
                        {
                            story: "Der Rennwagen rast mit dir um die Strecke! Du siehst einen geheimnisvollen Tunnel, der in Regenbogenfarben leuchtet. Das Auto sagt, er führt zu einer geheimen Rennwelt.",
                            choices: ["Durch den Regenbogen-Tunnel fahren", "Anhalten und die Box-Bereich erkunden"]
                        },
                        {
                            story: "Du triffst einen weisen alten Lastwagen, ein schnelles Motorrad und einen freundlichen Schulbus! Sie alle wollen dir ihre besonderen Fahrtricks beibringen und dir ihre Lieblingsorte zeigen.",
                            choices: ["Renntricks vom Motorrad lernen", "Mit dem Schulbus auf Abenteuer gehen"]
                        }
                    ]
                },
                monsters: {
                    initial: {
                        story: "Du entdeckst ein freundliches Monsterdorf versteckt in den Wolken! Ein flauschiges lila Monster mit großen, freundlichen Augen winkt dir zu. Die Monster hier sind nicht wie die gruseligen Geschichten - sie lieben es zu spielen und zu lachen!",
                        choices: ["Mit dem lila Monster ein Wolken-Hüpf-Spiel spielen", "Darum bitten, den Dorfchef der Monster zu treffen"]
                    },
                    continue: [
                        {
                            story: "Du hüpfst von Wolke zu Wolke mit deinem neuen Monster-Freund! Das lila Monster zeigt dir, wie man Regenbogenbrücken zwischen den Wolken macht. Du siehst ein funkelndes Schloss aus Zuckerwatte in der Ferne.",
                            choices: ["Das Zuckerwatte-Schloss besuchen", "Mehr Wolken-Hüpf-Tricks lernen"]
                        },
                        {
                            story: "Der Dorfchef ist ein weises altes Monster mit einer Sternenkrone! Sie erzählt dir von der besonderen Kraft der Monster, böse Träume in gute zu verwandeln. Sie bietet an, dir diese magische Fähigkeit beizubringen.",
                            choices: ["Die Traum-Verwandlungs-Magie lernen", "Darum bitten, anderen Kindern mit bösen Träumen zu helfen"]
                        }
                    ]
                }
            }
        };

        const language = this.selectedLanguage || 'english';
        const languageStories = demoStories[language];
        const topicStories = languageStories[this.selectedTopic] || languageStories.dinosaurs;
        
        if (isInitial) {
            return topicStories.initial;
        } else {
            const randomIndex = Math.floor(Math.random() * topicStories.continue.length);
            return topicStories.continue[randomIndex];
        }
    }

    displayDemoStory() {
        const demoStory = this.getDemoStory(true);
        this.displayStorySegment(demoStory);
    }

    displayStorySegment(segment) {
        this.hideLoading();
        
        const storyText = document.getElementById('storyText');
        const choicesContainer = document.getElementById('choicesContainer');
        
        // Add story text with animation and apply capitalization
        this.currentStory += ' ' + segment.story;
        const displayText = this.selectedCapitals === 'uppercase' ? segment.story.toUpperCase() : segment.story;
        storyText.innerHTML = `<p class="story-text">${displayText}</p>`;
        
        // Update progress - stories should have 8-10 chapters (10% per chapter)
        this.storyProgress = Math.min(this.storyProgress + 10, 100);
        document.getElementById('progressBar').style.width = `${this.storyProgress}%`;
        
        // Clear and add choice buttons
        choicesContainer.innerHTML = '';
        
        // Check if this is the final chapter (only at exactly 100%)
        const isLastChapter = this.storyProgress >= 100;
        
        segment.choices.forEach((choice, index) => {
            const button = document.createElement('button');
            button.className = 'choice-button w-full bg-white/90 hover:bg-white p-4 rounded-xl text-left shadow-lg border-2 border-transparent hover:border-blue-300 transition-all duration-300';
            const displayChoice = this.selectedCapitals === 'uppercase' ? choice.toUpperCase() : choice;
            button.innerHTML = `
                <div class="flex items-center space-x-3">
                    <div class="w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-white font-bold">
                        ${index + 1}
                    </div>
                    <span class="text-gray-800 font-semibold">${displayChoice}</span>
                </div>
            `;
            
            if (isLastChapter) {
                // For the final chapter, show celebration when choice is clicked
                button.addEventListener('click', () => this.completeStory());
            } else {
                button.addEventListener('click', () => this.makeChoice(choice));
            }
            choicesContainer.appendChild(button);
        });
    }

    async makeChoice(choice) {
        this.showLoading();
        this.chapterCount++;
        document.getElementById('chapterCount').textContent = this.chapterCount;
        
        try {
            const nextSegment = await this.generateStorySegment(false, choice);
            this.displayStorySegment(nextSegment);
        } catch (error) {
            console.error('Error continuing story:', error);
            const demoSegment = this.getDemoStory(false, choice);
            this.displayStorySegment(demoSegment);
        }
    }

    showLoading() {
        document.getElementById('loadingAnimation').classList.remove('hidden');
        document.getElementById('choicesContainer').style.opacity = '0.5';
    }

    hideLoading() {
        document.getElementById('loadingAnimation').classList.add('hidden');
        document.getElementById('choicesContainer').style.opacity = '1';
    }

    updateProgress() {
        // Progress is now updated in displayStorySegment to avoid premature completion
        // This method is kept for any other progress updates if needed
    }

    completeStory() {
        // Only increment if this story hasn't been completed yet
        if (!this.currentStoryCompleted) {
            this.storiesRead++;
            localStorage.setItem('storiesRead', this.storiesRead.toString());
            this.updateStoriesCount();
            this.currentStoryCompleted = true;
        }
        
        setTimeout(() => {
            const celebration = document.createElement('div');
            celebration.className = 'fixed inset-0 bg-black/50 flex items-center justify-center z-50';
            celebration.innerHTML = `
                <div class="bg-white rounded-2xl p-8 text-center max-w-md mx-4">
                    <div class="text-6xl mb-4">🎉</div>
                    <h3 class="text-2xl font-bold mb-4">Story Complete!</h3>
                    <p class="text-gray-600 mb-6">Great job reading your adventure! You've completed ${this.storiesRead} stories.</p>
                    <button id="celebrationClose" class="bg-gradient-to-r from-green-400 to-blue-500 text-white px-6 py-3 rounded-xl font-bold">
                        Read Another Story! 📚
                    </button>
                </div>
            `;
            
            document.body.appendChild(celebration);
            
            document.getElementById('celebrationClose').onclick = () => {
                document.body.removeChild(celebration);
                this.resetStory();
                this.showWelcomeScreen();
            };
        }, 1000);
    }

    updateStoriesCount() {
        document.getElementById('storiesCount').textContent = this.storiesRead;
    }

    resetStory() {
        this.selectedTopic = null;
        this.selectedCharacter = null;
        this.selectedLanguage = null;
        this.selectedCapitals = null;
        this.currentStory = '';
        this.storyProgress = 0;
        this.chapterCount = 1;
        this.currentStoryCompleted = false;
        
        // Reset UI
        document.querySelectorAll('.topic-btn, .character-btn, .language-btn, .capitals-btn').forEach(btn => {
            btn.classList.remove('ring-4', 'ring-blue-300');
        });
        
        document.getElementById('chapterCount').textContent = '1';
        document.getElementById('progressBar').style.width = '0%';
        this.checkStartButton();
    }

    showWelcomeScreen() {
        document.getElementById('welcomeScreen').classList.remove('hidden');
        document.getElementById('storyScreen').classList.add('hidden');
    }

    showStoryScreen() {
        document.getElementById('welcomeScreen').classList.add('hidden');
        document.getElementById('storyScreen').classList.remove('hidden');
    }
}

// Initialize the app when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new AdventureStories();
});
