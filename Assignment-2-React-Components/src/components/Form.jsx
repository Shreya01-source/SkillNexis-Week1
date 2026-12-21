
import { useState } from "react";
import Button from "./Button";

function Form({ onAddUser }) {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    function handleSubmit(event) {
        event.preventDefault();

        if (name.trim() === "" || email.trim() === "") {
            alert("Please fill in all fields.");
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        onAddUser({
            id: Date.now(),
            name: name.trim(),
            email: email.trim()
        });

        setName("");
        setEmail("");
    }

    return (
        <form className="user-form" onSubmit={handleSubmit}>

            <h2>Add New User</h2>

            <div className="form-group">
                <label htmlFor="name">Name</label>

                <input
                    type="text"
                    id="name"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                />
            </div>

            <div className="form-group">
                <label htmlFor="email">Email</label>

                <input
                    type="email"
                    id="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                />
            </div>

            <Button text="Add User" type="submit" />

        </form>
    );
}

export default Form;
