
import { useState } from "react";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Card from "./components/Card";
import Button from "./components/Button";
import Form from "./components/Form";

import "./App.css";

function App() {

    // State 1: Button click counter
    const [count, setCount] = useState(0);

    // State 2: User list
    const [users, setUsers] = useState([
        {
            id: 1,
            name: "Rahul",
            email: "rahul@example.com"
        },
        {
            id: 2,
            name: "Priya",
            email: "priya@example.com"
        }
    ]);

    // Sample card data
    const technologies = [
        {
            id: 1,
            title: "HTML",
            description: "HTML is used to create the structure of web pages.",
            category: "Frontend"
        },
        {
            id: 2,
            title: "CSS",
            description: "CSS is used to style and design web pages.",
            category: "Frontend"
        },
        {
            id: 3,
            title: "JavaScript",
            description: "JavaScript adds functionality and interactivity.",
            category: "Programming"
        },
        {
            id: 4,
            title: "React",
            description: "React is used to build reusable UI components.",
            category: "Frontend"
        },
        {
            id: 5,
            title: "Node.js",
            description: "Node.js allows JavaScript to run on the server.",
            category: "Backend"
        }
    ];

    // Function to add a new user
    function addUser(newUser) {
        setUsers((previousUsers) => [...previousUsers, newUser]);
    }

    // Function to delete a user
    function deleteUser(id) {
        setUsers((previousUsers) =>
            previousUsers.filter((user) => user.id !== id)
        );
    }

    return (
        <div className="app">

            {/* Header Component */}
            <Header />

            <main className="container" id="home">

                {/* Welcome Section */}
                <section className="welcome-section">
                    <h2>Welcome to React Components Practice</h2>

                    <p>
                        Learning reusable components, props,
                        state and dynamic rendering in React.
                    </p>
                </section>

                {/* Card Component Section */}
                <section className="section" id="cards">

                    <h2 className="section-title">
                        Reusable Card Components
                    </h2>

                    <div className="card-grid">

                        {technologies.map((technology) => (
                            <Card
                                key={technology.id}
                                title={technology.title}
                                description={technology.description}
                                category={technology.category}
                            />
                        ))}

                    </div>
                </section>

                {/* Button Component Section */}
                <section className="section counter-section">

                    <h2 className="section-title">
                        Button Component with State
                    </h2>

                    <p className="counter">
                        Button clicked: <strong>{count}</strong> times
                    </p>

                    <div className="button-group">

                        <Button
                            text="Click Me"
                            onClick={() => setCount(count + 1)}
                        />

                        <Button
                            text="Reset Counter"
                            onClick={() => setCount(0)}
                        />

                    </div>
                </section>

                {/* Form Component Section */}
                <section className="section" id="form">

                    <h2 className="section-title">
                        Form Component
                    </h2>

                    <Form onAddUser={addUser} />

                </section>

                {/* Dynamic User List */}
                <section className="section">

                    <h2 className="section-title">
                        Registered Users
                    </h2>

                    <div className="user-list">

                        {users.length === 0 ? (
                            <p>No users available. Add a user!</p>
                        ) : (

                            users.map((user) => (

                                <div className="user-card" key={user.id}>

                                    <div>
                                        <h3>{user.name}</h3>
                                        <p>{user.email}</p>
                                    </div>

                                    <Button
                                        text="Delete"
                                        onClick={() => deleteUser(user.id)}
                                    />

                                </div>

                            ))

                        )}

                    </div>

                </section>

            </main>

            {/* Footer Component */}
            <Footer />

        </div>
    );
}

export default App;
