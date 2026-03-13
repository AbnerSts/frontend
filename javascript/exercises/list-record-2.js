//Abner Dos Santos Almeida 76030
const arrstudents = [
  { firstName: "Aiden", lastName: "Murphy", email: "aiden.murphy@email.com", grade: "A" },
  { firstName: "Sophie", lastName: "O'Neill", email: "sophie.oneill@email.com", grade: "B+" },
  { firstName: "Lucas", lastName: "Garcia", email: "lucas.garcia@email.com", grade: "A-" },
  { firstName: "Mia", lastName: "Khan", email: "mia.khan@email.com", grade: "B" },
  { firstName: "Ethan", lastName: "Brown", email: "ethan.brown@email.com", grade: "C+" },
  { firstName: "Isla", lastName: "Doyle", email: "isla.doyle@email.com", grade: "A+" },
  { firstName: "Noah", lastName: "Wang", email: "noah.wang@email.com", grade: "B-" },
  { firstName: "Amelia", lastName: "Smith", email: "amelia.smith@email.com", grade: "A" },
  { firstName: "Leo", lastName: "Rossi", email: "leo.rossi@email.com", grade: "C" },
  { firstName: "Freya", lastName: "Johansen", email: "freya.j@email.com", grade: "B+" }
];

const container = document.getElementById("studentsContainer");

arrstudents.forEach(student => {
  const card = document.createElement("div");

  card.className = `
    relative bg-gray-900/80 rounded-2xl p-6
    border border-cyan-500/40
    hover:border-neonBlue
    hover:shadow-neonStrong
    transition-all duration-300
    group overflow-hidden
  `;

  card.innerHTML = `
    <!-- Neon streak -->
    <div class="absolute inset-0 bg-gradient-to-r from-transparent via-neonBlue/20 to-transparent
      translate-x-[-100%] group-hover:translate-x-[100%]
      transition-transform duration-700"></div>

    <h2 class="relative text-xl font-bold text-neonBlue mb-2 tracking-wide">
      ${student.firstName} ${student.lastName}
    </h2>

    <p class="relative text-sm text-gray-400 break-all">
      ${student.email}
    </p>

    <div class="relative mt-5 flex items-center justify-between">
      <span class="text-xs uppercase tracking-widest text-gray-500">
        Grade
      </span>

      <span class="px-4 py-1 rounded-full text-sm font-bold
        bg-neonBlue/20 text-neonBlue border border-neonBlue/50">
        ${student.grade}
      </span>
    </div>
  `;

  container.appendChild(card);
});
