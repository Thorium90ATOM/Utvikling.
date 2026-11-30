




const usersSelect = document.getElementById("users");
const taskSelect = document.getElementById("tasks");
const yearSelect = document.getElementById("year");
const monthSelect = document.getElementById("month");


//usersSelect.onchange = fetchTaskDone;

class User {
  constructor(id, username) {
  this.id = id;
  this.username = username;
  }
}




let users = null
let tasks = null
let familyPoints = null;
let done = null;
let thisUser = null




async function main() {
  
  await fetchData()
}


async function fetchData() {
  const currentMonth = new Date().getMonth() + 1
  const currentYear = new Date().getFullYear()
  
  await fetchCurrentUser()
  /*
  await fetchUsers()
  await fetchStats()
  await fetchTasks()
  await fetchTaskDone()
  */
  };

  
document.addEventListener('DOMContentLoaded', main)



async function fetchCurrentUser() {
    try {
        const response = await fetch('/currentUser');

        if (!response.ok) {
            throw new Error('Kunne ikke hente bruker');
        }

        const user = await response.json();

        thisUser = new User(user.id, user.username);

        console.log(thisUser);

    } catch (error) {
        console.log('Feil ved henting av bruker:', error);
    }
}



















