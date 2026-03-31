"use client";
import 'bootstrap/dist/css/bootstrap.min.css';

import { useState, useEffect } from 'react';
import { redirect } from 'next/navigation';
import { Form, Row, Col, Button } from 'react-bootstrap';
var md5 = require("md5");

export default function SignIn() {
    const [validated, setValidated] = useState(false);
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    useEffect(() => {
        localStorage.setItem("access_token", "notoken");
    }, []);

    const onSignIn = (event) => {
        const form = event.currentTarget;
        event.preventDefault();

        if (form.checkValidity() === false) {
            event.stopPropagation();
        } else {
            doSignIn();
        }

        setValidated(true);
    };

    const doSignIn = async () => {
        const authenToken = await getAuthenToken();
        const d = await getAccessToken(authenToken);

        console.log(d);

        if (d.result) {
            localStorage.setItem("access_token", d.data.access_token);
            localStorage.setItem("user_id", d.data.user_info.emp_id); // หรือใช้ user_id ตาม SQL ใหม่
            localStorage.setItem("username", d.data.user_info.username);
            localStorage.setItem("first_name", d.data.user_info.first_name);
            localStorage.setItem("role_id", d.data.user_info.role_id);

            if (d.data.user_info.role_id == 1) {
                redirect("/menu"); 
            } else {
                redirect("/user"); 
            }
        } else {
            alert("Login Failed: " + d.message);
        }
    }

    const getAuthenToken = async () => {
        const response = await fetch(
            "http://localhost:8080/api/authen_request",
            {
                method: "POST",
                headers: {
                    Accept: "application/json",
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    authen_request: md5(username)
                })
            }
        );

        const res = await response.json();
        return res.data;
    }

    const getAccessToken = async (authenToken) => {
        var baseString = username + "&" + md5(password);
        var authenSignature = md5(baseString);

        const response = await fetch(
            "http://localhost:8080/api/access_request",
            {
                method: "POST",
                headers: {
                    Accept: "application/json",
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    authen_signature: authenSignature,
                    authen_token: authenToken
                })
            }
        );

        const d = await response.json();
        return d;
    }

    return (
        <div className='container vh-100 d-flex align-items-center justify-content-center'>
            <div className="card p-4 shadow" style={{ width: '400px' }}>
                <h3 className="text-center mb-4">Cafe SignIn</h3>
                <Form noValidate validated={validated} onSubmit={onSignIn}>
                    <Row className="mb-3">
                        <Form.Group as={Col} controlId="validateUsername">
                            <Form.Label>Username</Form.Label>
                            <Form.Control
                                required
                                type="text"
                                placeholder="Username"
                                onChange={(e) => setUsername(e.target.value)}
                            />
                            <Form.Control.Feedback type="invalid">
                                กรุณากรอก Username
                            </Form.Control.Feedback>
                        </Form.Group>
                    </Row>
                    <Row className="mb-3">
                        <Form.Group as={Col} controlId="validatePassword">
                            <Form.Label>Password</Form.Label>
                            <Form.Control
                                required
                                type="password"
                                placeholder="Password"
                                onChange={(e) => setPassword(e.target.value)}
                            />
                            <Form.Control.Feedback type="invalid">
                                กรุณากรอก Password
                            </Form.Control.Feedback>
                        </Form.Group>
                    </Row>
                    <div className="d-grid gap-2">
                        <Button type="submit" variant="primary">Login</Button>
                    </div>
                </Form>
            </div>
        </div>
    );
}