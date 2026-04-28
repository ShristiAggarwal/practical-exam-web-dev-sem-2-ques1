async function fetchUsers() {
  try {
    const response = await 
    fetch("https://jsonplaceholder.typicode.com/users");
    const data = await response.json();

    const userList = 
    document.getElementById("userList");
      userList.innerHTML = "";

    data.forEach(user => {
      const li = document.createElement("li");
      li.innerHTML = ${user.name} - ${user.email};
      userList.appendChild(li);
    });

  } catch (error) {
    console.log("Error fetching data:", error);
    document.getElementById("userList").innerHTML =
      "<li>Failed to load data</li>";
  }
}