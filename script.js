const activities = [

  { name: "Complete Math Homework", description: "Finish the exercises on algebra.", status: "Pending" },

  { name: "Read Science Chapter", description: "Read Chapter 3 of the Physics book.", status: "Pending" },

  { name: "Write History Essay", description: "Complete the essay on World War II.", status: "Pending" }

];

function updateActivityList() {

  const activityList = document.getElementById('activityList');

  activityList.innerHTML = ''; // Clear the list

  activities.forEach((activity, index) => {

    const li = document.createElement('li');

    li.innerHTML = `

      <span>${activity.name}: ${activity.description}</span>

      <span>Status: ${activity.status}</span>

      <button onclick="toggleStatus(${index})">Mark as ${activity.status === 'Pending' ? 'Completed' : 'Pending'}</button>

    `;

    activityList.appendChild(li);

  });

  updateProgress();

}

function toggleStatus(index) {

  activities[index].status = activities[index].status === 'Pending' ? 'Completed' : 'Pending';

  updateActivityList();

}

function updateProgress() {

  const completed = activities.filter(activity => activity.status === 'Completed').length;

  const total = activities.length;

  document.getElementById('progress-summary').innerText = `${completed} out of ${total} activities completed`;

}

updateActivityList();