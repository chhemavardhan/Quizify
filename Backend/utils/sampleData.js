// Sample quizzes used by the seeder. Edit or add more as you like.
// q(question, [options], indexOfCorrectOption, explanation)
const q = (text, options, correctIndex, explanation) => ({ text, options, correctIndex, explanation });

export const sampleQuizzes = [
  {
    title: 'JavaScript Basics',
    description: 'Warm up with the core ideas of JavaScript: variables, types and functions.',
    category: 'Programming',
    difficulty: 'easy',
    timeLimit: 5,
    questions: [
      q('Which keyword declares a variable that cannot be reassigned?', ['var', 'let', 'const', 'static'], 2, '"const" creates a binding that cannot be reassigned.'),
      q('What does typeof null return in JavaScript?', ['"null"', '"object"', '"undefined"', '"number"'], 1, 'This is a well known quirk: typeof null is "object".'),
      q('Which method adds an item to the end of an array?', ['push()', 'pop()', 'shift()', 'concat()'], 0, 'push() appends items to the end of an array.'),
      q('What is the result of "5" + 3 in JavaScript?', ['8', '"53"', 'NaN', 'Error'], 1, 'The + operator joins text, so 3 is converted to "3".'),
      q('Which symbol is used for strict equality?', ['==', '=', '===', '!='], 2, '=== compares both value and type.'),
      q('What does JSON stand for?', ['JavaScript Object Notation', 'Java Standard Object Name', 'JavaScript Online Network', 'Joined Script Object Notes'], 0, 'JSON means JavaScript Object Notation.')
    ]
  },
  {
    title: 'Python Starter',
    description: 'Check your knowledge of beginner friendly Python concepts.',
    category: 'Programming',
    difficulty: 'medium',
    timeLimit: 6,
    questions: [
      q('Which function prints text to the screen in Python?', ['echo()', 'print()', 'console.log()', 'write()'], 1, 'print() displays output in Python.'),
      q('Which data type is immutable in Python?', ['list', 'dict', 'set', 'tuple'], 3, 'Tuples cannot be changed after they are created.'),
      q('How do you start a comment in Python?', ['//', '/*', '#', '--'], 2, 'A # begins a single line comment.'),
      q('What is len([1, 2, 3, 4])?', ['3', '4', '5', 'Error'], 1, 'The list has four items.'),
      q('Which keyword is used to define a function?', ['func', 'function', 'def', 'lambda only'], 2, 'Functions start with the "def" keyword.'),
      q('What is the output of 7 // 2?', ['3.5', '3', '4', '2'], 1, '// is floor division and drops the decimal part.')
    ]
  },
  {
    title: 'HTML & CSS Essentials',
    description: 'Build your foundation for creating beautiful web pages.',
    category: 'Web Development',
    difficulty: 'easy',
    timeLimit: 5,
    questions: [
      q('Which tag creates the largest heading in HTML?', ['<h6>', '<head>', '<h1>', '<header>'], 2, '<h1> is the top level heading.'),
      q('Which CSS property changes the text color?', ['font-color', 'color', 'text-style', 'foreground'], 1, 'The "color" property sets text color.'),
      q('Which layout system arranges items in rows or columns easily?', ['Flexbox', 'Floats only', 'Tables only', 'Frames'], 0, 'Flexbox is designed for one-dimensional layouts.'),
      q('What does CSS stand for?', ['Creative Style Sheets', 'Cascading Style Sheets', 'Computer Style Syntax', 'Colorful Style Scripts'], 1, 'CSS means Cascading Style Sheets.'),
      q('Which HTML tag is used for a hyperlink?', ['<link>', '<a>', '<href>', '<url>'], 1, 'The anchor tag <a> creates links.'),
      q('Which unit is relative to the root font size?', ['px', 'cm', 'rem', 'pt'], 2, 'rem is relative to the font size of the root element.')
    ]
  },
  {
    title: 'React Fundamentals',
    description: 'Components, props, state and hooks explained in short questions.',
    category: 'Web Development',
    difficulty: 'medium',
    timeLimit: 6,
    questions: [
      q('Which hook is used to store state in a function component?', ['useEffect', 'useState', 'useRef', 'useMemo'], 1, 'useState returns a value and a function to update it.'),
      q('What is JSX?', ['A database', 'A syntax extension that looks like HTML', 'A CSS library', 'A testing tool'], 1, 'JSX lets you write HTML-like markup inside JavaScript.'),
      q('How do parent components send data to children?', ['State', 'Props', 'Cookies', 'Events only'], 1, 'Props pass data from parent to child.'),
      q('Which hook runs code after a component renders?', ['useState', 'useContext', 'useEffect', 'useReducer'], 2, 'useEffect is used for side effects such as API calls.'),
      q('What must each item in a rendered list have?', ['A class', 'A unique key', 'An id attribute', 'A style'], 1, 'Keys help React track list items.'),
      q('Which tool is commonly used to start a fast React project?', ['Vite', 'Maven', 'Gradle', 'Composer'], 0, 'Vite is a fast modern build tool for React.')
    ]
  },
  {
    title: 'Space & Science Facts',
    description: 'Explore the universe and the world of science.',
    category: 'Science',
    difficulty: 'easy',
    timeLimit: 5,
    questions: [
      q('Which planet is known as the Red Planet?', ['Venus', 'Mars', 'Jupiter', 'Mercury'], 1, 'Mars looks red because of iron oxide on its surface.'),
      q('What gas do plants absorb from the air?', ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Hydrogen'], 2, 'Plants use carbon dioxide for photosynthesis.'),
      q('What is the chemical symbol for water?', ['O2', 'H2O', 'CO2', 'HO'], 1, 'Water has two hydrogen atoms and one oxygen atom.'),
      q('Which organ pumps blood around the body?', ['Lungs', 'Liver', 'Heart', 'Kidney'], 2, 'The heart pumps blood through the body.'),
      q('What is the center of an atom called?', ['Electron', 'Nucleus', 'Proton shell', 'Molecule'], 1, 'The nucleus holds protons and neutrons.'),
      q('Which force pulls objects towards the Earth?', ['Magnetism', 'Friction', 'Gravity', 'Tension'], 2, 'Gravity attracts objects towards the Earth.')
    ]
  },
  {
    title: 'Math Brain Teasers',
    description: 'Quick calculations and number facts to sharpen your mind.',
    category: 'Mathematics',
    difficulty: 'medium',
    timeLimit: 6,
    questions: [
      q('What is 12 x 12?', ['124', '134', '144', '154'], 2, '12 multiplied by 12 equals 144.'),
      q('What is the square root of 81?', ['7', '8', '9', '10'], 2, '9 x 9 = 81.'),
      q('How many degrees are in a triangle?', ['90', '180', '270', '360'], 1, 'The angles of a triangle add up to 180 degrees.'),
      q('What is 15% of 200?', ['20', '25', '30', '35'], 2, '200 x 0.15 = 30.'),
      q('Which of these is a prime number?', ['21', '27', '29', '33'], 2, '29 can only be divided by 1 and itself.'),
      q('What is the value of 2 to the power of 5?', ['10', '16', '25', '32'], 3, '2 x 2 x 2 x 2 x 2 = 32.')
    ]
  },
  {
    title: 'World Wonders & Geography',
    description: 'Test what you know about countries, capitals and landmarks.',
    category: 'General Knowledge',
    difficulty: 'easy',
    timeLimit: 5,
    questions: [
      q('What is the capital of Japan?', ['Seoul', 'Beijing', 'Tokyo', 'Bangkok'], 2, 'Tokyo is the capital city of Japan.'),
      q('Which is the largest ocean on Earth?', ['Atlantic', 'Indian', 'Arctic', 'Pacific'], 3, 'The Pacific Ocean covers about a third of the planet.'),
      q('In which country is the Taj Mahal located?', ['India', 'Pakistan', 'Nepal', 'Bangladesh'], 0, 'The Taj Mahal is in Agra, India.'),
      q('How many continents are there?', ['5', '6', '7', '8'], 2, 'There are seven continents.'),
      q('Which river flows through Egypt?', ['Amazon', 'Nile', 'Danube', 'Ganges'], 1, 'The Nile is the longest river in Africa.'),
      q('What is the tallest mountain above sea level?', ['K2', 'Mount Everest', 'Kilimanjaro', 'Mont Blanc'], 1, 'Mount Everest rises about 8,849 metres.')
    ]
  },
  {
    title: 'History Highlights',
    description: 'Journey through important events and people from the past.',
    category: 'History',
    difficulty: 'medium',
    timeLimit: 6,
    questions: [
      q('Who was the first President of the United States?', ['Abraham Lincoln', 'George Washington', 'Thomas Jefferson', 'John Adams'], 1, 'George Washington served from 1789 to 1797.'),
      q('In which year did India gain independence?', ['1942', '1945', '1947', '1950'], 2, 'India became independent on 15 August 1947.'),
      q('Which ancient civilization built the pyramids of Giza?', ['Romans', 'Greeks', 'Egyptians', 'Mayans'], 2, 'The pyramids were built by ancient Egyptians.'),
      q('Who is known as the Father of the Nation in India?', ['Jawaharlal Nehru', 'Mahatma Gandhi', 'Sardar Patel', 'B. R. Ambedkar'], 1, 'Mahatma Gandhi is called the Father of the Nation.'),
      q('The Second World War ended in which year?', ['1939', '1943', '1945', '1950'], 2, 'World War II ended in 1945.'),
      q('Who painted the Mona Lisa?', ['Michelangelo', 'Leonardo da Vinci', 'Raphael', 'Van Gogh'], 1, 'Leonardo da Vinci painted the Mona Lisa.')
    ]
  },
  {
    title: 'English Grammar Check',
    description: 'Tricky grammar and vocabulary questions made simple.',
    category: 'English',
    difficulty: 'easy',
    timeLimit: 5,
    questions: [
      q('Choose the correct sentence.', ['She go to school.', 'She goes to school.', 'She going to school.', 'She gone to school.'], 1, 'With "she" the verb takes an -s: goes.'),
      q('What is the plural of "child"?', ['childs', 'childes', 'children', 'childrens'], 2, '"Children" is an irregular plural.'),
      q('Which word is a synonym of "happy"?', ['Sad', 'Joyful', 'Angry', 'Tired'], 1, '"Joyful" has a similar meaning to happy.'),
      q('Which is a noun?', ['Quickly', 'Beautiful', 'Teacher', 'Run'], 2, 'A teacher is a person, so it is a noun.'),
      q('Choose the correct word: "They are going ___ the park."', ['to', 'too', 'two', 'at to'], 0, '"to" shows direction.'),
      q('What is the opposite of "ancient"?', ['Old', 'Modern', 'Historic', 'Classic'], 1, '"Modern" is the opposite of ancient.')
    ]
  }
  ,{
    title: 'Node.js & Express Basics',
    description: 'Build backends with Node.js and the Express framework.',
    category: 'Web Development',
    difficulty: 'medium',
    timeLimit: 6,
    questions: [
      q('Which command creates a new package.json file?', ['node start', 'npm init', 'npm run', 'node new'], 1, '"npm init" walks you through creating package.json.'),
      q('Which Express method handles GET requests?', ['app.get()', 'app.fetch()', 'app.read()', 'app.load()'], 0, 'app.get() defines a route for GET requests.'),
      q('What is middleware in Express?', ['A database', 'A function that runs between request and response', 'A CSS file', 'A browser plugin'], 1, 'Middleware can read or change req and res and call next().'),
      q('Which package loads variables from a .env file?', ['dotenv', 'cors', 'bcrypt', 'nodemon'], 0, 'dotenv puts .env values into process.env.'),
      q('Which HTTP status code means "Not Found"?', ['200', '301', '404', '500'], 2, '404 means the resource was not found.'),
      q('After express.json() runs, where is the JSON body available?', ['req.query', 'req.body', 'req.params', 'res.body'], 1, 'Parsed JSON is placed in req.body.')
    ]
  },
  {
    title: 'MongoDB & Mongoose Essentials',
    description: 'Understand documents, collections and the Mongoose library.',
    category: 'Web Development',
    difficulty: 'medium',
    timeLimit: 6,
    questions: [
      q('MongoDB is what type of database?', ['Relational', 'NoSQL document database', 'Graph only', 'Spreadsheet'], 1, 'MongoDB stores data as flexible JSON-like documents.'),
      q('What is Mongoose?', ['A CSS framework', 'An ODM library for MongoDB and Node.js', 'A web browser', 'A testing tool'], 1, 'Mongoose maps JavaScript objects to MongoDB documents.'),
      q('Groups of documents in MongoDB are called?', ['Tables', 'Rows', 'Collections', 'Sheets'], 2, 'Documents are stored in collections.'),
      q('Which field is added to every document by default?', ['_id', 'id_key', 'uid', 'primary'], 0, 'MongoDB creates a unique _id for each document.'),
      q('Which Mongoose method returns all matching documents?', ['find()', 'get()', 'select()', 'list()'], 0, 'Model.find() returns matching documents.'),
      q('What does BSON stand for?', ['Binary JSON', 'Basic Syntax Object Notation', 'Big Stored Object Name', 'Binary Script Online'], 0, 'MongoDB stores data in Binary JSON (BSON).')
    ]
  },
  {
    title: 'Data Structures & Algorithms',
    description: 'A tougher challenge on complexity, stacks, queues and sorting.',
    category: 'Programming',
    difficulty: 'hard',
    timeLimit: 8,
    questions: [
      q('What is the time complexity of binary search?', ['O(n)', 'O(log n)', 'O(n log n)', 'O(1)'], 1, 'Binary search halves the search space each step.'),
      q('Which data structure follows Last In, First Out?', ['Queue', 'Stack', 'Array', 'Graph'], 1, 'A stack removes the most recently added item first.'),
      q('Which traversal uses a queue?', ['Depth-first search', 'Breadth-first search', 'Inorder traversal', 'Binary search'], 1, 'BFS explores level by level using a queue.'),
      q('What is the worst-case time of quicksort?', ['O(n log n)', 'O(n)', 'O(n squared)', 'O(log n)'], 2, 'With very bad pivots quicksort degrades to O(n squared).'),
      q('Average time to look up a key in a hash table?', ['O(1)', 'O(n)', 'O(log n)', 'O(n log n)'], 0, 'Hash tables give constant time lookups on average.'),
      q('Which sorting algorithm guarantees O(n log n) in the worst case?', ['Bubble sort', 'Insertion sort', 'Merge sort', 'Selection sort'], 2, 'Merge sort always splits and merges in O(n log n).')
    ]
  },
  {
    title: 'Physics Fundamentals',
    description: 'Forces, energy, light and electricity in simple questions.',
    category: 'Science',
    difficulty: 'medium',
    timeLimit: 6,
    questions: [
      q('What is the SI unit of force?', ['Joule', 'Newton', 'Watt', 'Pascal'], 1, 'Force is measured in newtons (N).'),
      q('Approximate speed of light in a vacuum?', ['3 x 10^6 m/s', '3 x 10^8 m/s', '3 x 10^10 m/s', '300 m/s'], 1, 'Light travels at about 300,000 km per second.'),
      q('Which law is written as F = ma?', ['Newton\'s first law', 'Newton\'s second law', 'Newton\'s third law', 'Ohm\'s law'], 1, 'Newton\'s second law links force, mass and acceleration.'),
      q('What is the SI unit of electric current?', ['Volt', 'Ohm', 'Ampere', 'Coulomb'], 2, 'Current is measured in amperes.'),
      q('Energy possessed by a moving object is called?', ['Potential energy', 'Kinetic energy', 'Thermal energy', 'Chemical energy'], 1, 'Moving objects have kinetic energy.'),
      q('Which lens converges parallel rays of light?', ['Concave', 'Convex', 'Plane', 'Cylindrical only'], 1, 'A convex lens brings light rays together.')
    ]
  },
  {
    title: 'Human Body & Biology',
    description: 'Discover how the human body and living cells work.',
    category: 'Science',
    difficulty: 'easy',
    timeLimit: 5,
    questions: [
      q('What is the largest organ of the human body?', ['Liver', 'Heart', 'Skin', 'Brain'], 2, 'The skin is the body\'s largest organ.'),
      q('Which part of the cell is called its powerhouse?', ['Nucleus', 'Mitochondria', 'Ribosome', 'Membrane'], 1, 'Mitochondria produce most of the cell\'s energy.'),
      q('Which blood cells carry oxygen?', ['White blood cells', 'Platelets', 'Red blood cells', 'Plasma'], 2, 'Red blood cells carry oxygen using haemoglobin.'),
      q('How many bones does an adult human have?', ['106', '206', '306', '406'], 1, 'An adult skeleton has 206 bones.'),
      q('Which vitamin is made when skin is exposed to sunlight?', ['Vitamin A', 'Vitamin C', 'Vitamin D', 'Vitamin K'], 2, 'Sunlight helps the skin produce vitamin D.'),
      q('What is the basic unit of life?', ['Atom', 'Cell', 'Tissue', 'Organ'], 1, 'All living things are made of cells.')
    ]
  },
  {
    title: 'Algebra & Geometry Challenge',
    description: 'Solve equations and shape problems against the clock.',
    category: 'Mathematics',
    difficulty: 'hard',
    timeLimit: 8,
    questions: [
      q('Solve for x: 2x + 6 = 18', ['x = 4', 'x = 6', 'x = 8', 'x = 12'], 1, '2x = 12, so x = 6.'),
      q('Area of a circle with radius 7 (use pi = 22/7)?', ['44', '77', '154', '308'], 2, 'Area = pi x r x r = 22/7 x 49 = 154.'),
      q('Sum of interior angles of a hexagon?', ['540 degrees', '720 degrees', '900 degrees', '360 degrees'], 1, '(6 - 2) x 180 = 720 degrees.'),
      q('(a + b) squared equals?', ['a2 + b2', 'a2 + 2ab + b2', 'a2 - 2ab + b2', '2a + 2b'], 1, 'Expanding gives a2 + 2ab + b2.'),
      q('A right triangle has sides 6 and 8. What is the hypotenuse?', ['9', '10', '12', '14'], 1, '6 squared + 8 squared = 100, so the hypotenuse is 10.'),
      q('What is the value of sin 30 degrees?', ['1', '0', '1/2', 'Square root of 3 / 2'], 2, 'sin 30 degrees is 1/2.')
    ]
  },
  {
    title: 'India: Geography & Culture',
    description: 'Famous places, rivers and symbols of India.',
    category: 'General Knowledge',
    difficulty: 'medium',
    timeLimit: 6,
    questions: [
      q('What is the capital of India?', ['Mumbai', 'New Delhi', 'Kolkata', 'Chennai'], 1, 'New Delhi is the capital of India.'),
      q('Which is the largest Indian state by area?', ['Madhya Pradesh', 'Maharashtra', 'Rajasthan', 'Uttar Pradesh'], 2, 'Rajasthan is the largest state by area.'),
      q('Which is the national animal of India?', ['Lion', 'Elephant', 'Tiger', 'Leopard'], 2, 'The Bengal tiger is India\'s national animal.'),
      q('Which is the highest mountain peak in India?', ['Nanda Devi', 'Kangchenjunga', 'K2', 'Everest'], 1, 'Kangchenjunga is the highest peak within India.'),
      q('The Gateway of India is located in which city?', ['Delhi', 'Mumbai', 'Chennai', 'Kolkata'], 1, 'The Gateway of India stands in Mumbai.'),
      q('Which river is considered the holiest in India?', ['Yamuna', 'Godavari', 'Ganga', 'Krishna'], 2, 'The Ganga is regarded as the holiest river.')
    ]
  },
  {
    title: 'Ancient Civilizations',
    description: 'Egypt, Indus Valley, Babylon and more from the ancient world.',
    category: 'History',
    difficulty: 'hard',
    timeLimit: 7,
    questions: [
      q('Mohenjo-daro belonged to which civilization?', ['Egyptian', 'Indus Valley', 'Mesopotamian', 'Chinese'], 1, 'Mohenjo-daro was a major Indus Valley city.'),
      q('Which civilization used hieroglyphic writing?', ['Romans', 'Greeks', 'Egyptians', 'Persians'], 2, 'Ancient Egyptians wrote in hieroglyphs.'),
      q('Which artifact helped scholars decipher hieroglyphs?', ['Rosetta Stone', 'Dead Sea Scrolls', 'Moai', 'Sphinx'], 0, 'The Rosetta Stone carried the same text in three scripts.'),
      q('The Code of Hammurabi comes from which city-state?', ['Athens', 'Babylon', 'Sparta', 'Carthage'], 1, 'Hammurabi was a king of Babylon.'),
      q('Who founded the Maurya Empire?', ['Ashoka', 'Chandragupta Maurya', 'Bindusara', 'Harsha'], 1, 'Chandragupta Maurya founded the empire around 321 BCE.'),
      q('The Great Wall was built mainly by which civilization?', ['Chinese', 'Roman', 'Aztec', 'Egyptian'], 0, 'Chinese dynasties built and rebuilt the Great Wall.')
    ]
  },
  {
    title: 'Vocabulary Builder',
    description: 'Learn useful English words and their meanings.',
    category: 'English',
    difficulty: 'medium',
    timeLimit: 6,
    questions: [
      q('What does "benevolent" mean?', ['Cruel', 'Kind and generous', 'Lazy', 'Nervous'], 1, 'A benevolent person wishes to do good for others.'),
      q('What is the opposite of "expand"?', ['Grow', 'Contract', 'Stretch', 'Extend'], 1, 'To contract means to become smaller.'),
      q('What does "ephemeral" mean?', ['Lasting a very short time', 'Very large', 'Extremely loud', 'Ancient'], 0, 'Ephemeral things last only a short while.'),
      q('Which word is a synonym of "diligent"?', ['Careless', 'Hardworking', 'Sleepy', 'Rude'], 1, 'Diligent means careful and hardworking.'),
      q('What does "candid" mean?', ['Sweet', 'Honest and frank', 'Secret', 'Angry'], 1, 'A candid answer is open and honest.'),
      q('"Meticulous" describes someone who is?', ['Careless', 'Very careful about details', 'Always late', 'Shy'], 1, 'Meticulous people pay close attention to detail.')
    ]
  }
];

// Demo players created by the seeder so the leaderboard is not empty (password: Demo@123)
export const demoUsers = [
  { name: 'Aarav Sharma', email: 'aarav@quizify.com' },
  { name: 'Priya Reddy', email: 'priya@quizify.com' },
  { name: 'Rohan Mehta', email: 'rohan@quizify.com' },
  { name: 'Sneha Iyer', email: 'sneha@quizify.com' },
  { name: 'Kabir Singh', email: 'kabir@quizify.com' }
];
