
// User Management System

const users = [];

function addUser(name, email) {
    const user = {
        id: users.length + 1,
        name,
        email,
        createdAt: new Date()
    };

    users.push(user);

    console.log("User added successfully!");
}

function displayUsers() {
    console.log("All Users:");

    users.forEach(user => {
        console.log(user);
    });
}

function deleteUser(id) {
    const index = users.findIndex(user => user.id === id);

    if (index === -1) {
        console.log("User not found");
        return;
    }

    users.splice(index, 1);
    console.log("User deleted successfully!");
}

// Execute
addUser("Manvesh", "manvesh@gmail.com");
addUser("Rahul", "rahul@gmail.com");

displayUsers();

deleteUser(1);

displayUsers();