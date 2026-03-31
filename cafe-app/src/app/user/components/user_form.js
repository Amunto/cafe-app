"use client"

import { useState, useEffect } from "react"

import { getFormDataForAdd, getFormDataForUpdate } from "@/app/api/user_api"; 
import { Form, Row, Col, Button } from 'react-bootstrap';

export default function UserForm(props){
    const [roleStore, setRoleStore] = useState([]); 

    const [validated, setValidated] = useState(false);
    
    
    const [userId, setUserId] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [roleId, setRoleId] = useState(0);
    const [registDate, setRegistDate] = useState("");
    const [registTime, setRegistTime] = useState("");

    useEffect(() => {
        async function fetchData(){
            if(props.op == "ADD"){
                const d = await getFormDataForAdd();
                console.log("FORM DATA:", d);
                setRoleStore(d.data.role_store); 
                
                
                const now = new Date();
                setRegistDate(now.toISOString().split('T')[0]);
                setRegistTime(now.toTimeString().split(' ')[0]);
            } else {
                
                const d = await getFormDataForUpdate(props.userId);
                setRoleStore(d.data.role_store);

                const userData = d.data.user_data[0];
                setUserId(userData.user_id);
                setUsername(userData.username);
                setFirstName(userData.first_name);
                setLastName(userData.last_name);
                setRoleId(userData.role_id);

                if (userData.regist_date) {
                    const rd = userData.regist_date.split(" ");
                    setRegistDate(rd[0]);
                    setRegistTime(rd[1]);
                }
            }
        }

        fetchData();
    }, [props.op, props.userId]);

    const onSubmit = (event) => {
        event.preventDefault(); 
        const form = event.currentTarget;

        if(form.checkValidity() === false){
            event.stopPropagation();
        } else {
            // แพ็คข้อมูลส่งไปที่ onSave ตามโครงสร้าง SQL รูปที่ 5
            const data = {
                user_id: userId,
                username: username,
                password: password, // ส่งเฉพาะตอน Register หรือเปลี่ยนใหม่
                first_name: firstName,
                last_name: lastName,
                role_id: roleId,
                regist_date: `${registDate} ${registTime}` // รวมร่าง Date + Time เป็น DATETIME
            }

            props.onSave(data);
        }

        setValidated(true);
    };

    return(
        <Form noValidate validated={validated} onSubmit={onSubmit} className="container m-auto mt-4 p-4 border rounded shadow-sm bg-light">
            <h3 className="mb-4 text-primary">{props.op == "ADD" ? "Register User" : "Update User Profile"}</h3>
            
            <Row className='mb-3'>
                <Form.Group as={Col} controlId='validateUsername'>
                    <Form.Label>Username</Form.Label>
                    <Form.Control
                        required
                        type='text'
                        value={username}
                        placeholder='Username'
                        onChange={(e) => setUsername(e.target.value)}
                    />
                    <Form.Control.Feedback type='invalid'>กรุณากรอก Username</Form.Control.Feedback>
                </Form.Group>
                
                <Form.Group as={Col} controlId='validatePassword'>
                    <Form.Label>Password</Form.Label>
                    <Form.Control
                        required={props.op == "ADD"} // บังคับตอนสมัครสมาชิกเท่านั้น
                        type='password'
                        value={password}
                        placeholder={props.op == "ADD" ? 'Password' : 'Leave blank to keep current'}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <Form.Control.Feedback type='invalid'>กรุณากรอก Password</Form.Control.Feedback>
                </Form.Group>
            </Row>

            <Row className='mb-3'>
                <Form.Group as={Col} controlId='validateFirstName'>
                    <Form.Label>First Name</Form.Label>
                    <Form.Control
                        required
                        type='text'
                        value={firstName}
                        placeholder='First name'
                        onChange={(e) => setFirstName(e.target.value)} />
                    <Form.Control.Feedback type='invalid'>กรุณากรอกชื่อจริง</Form.Control.Feedback>
                </Form.Group>
                <Form.Group as={Col} controlId='validateLastName'>
                    <Form.Label>Last Name</Form.Label>
                    <Form.Control
                        required
                        type='text'
                        value={lastName}
                        placeholder='Last name'
                        onChange={(e) => setLastName(e.target.value)} />
                    <Form.Control.Feedback type='invalid'>กรุณากรอกนามสกุล</Form.Control.Feedback>
                </Form.Group>
            </Row>

            <Row className='mb-3'>
                {/* ช่องกรอก Registration Date (เลียนแบบ Birth Date เดิม) */}
                <Form.Group as={Col} controlId='validateRegistDate'>
                    <Form.Label>Registration Date</Form.Label>
                    <Form.Control
                        required
                        type='date'
                        value={registDate}
                        onChange={(e) => setRegistDate(e.target.value)} />
                    <Form.Control.Feedback type='invalid'>กรุณาระบุวันที่สมัคร</Form.Control.Feedback>
                </Form.Group>
                <Form.Group as={Col} controlId='validateRegistTime'>
                    <Form.Label>Registration Time</Form.Label>
                    <Form.Control
                        required
                        type='time'
                        step={1}
                        value={registTime}
                        onChange={(e) => setRegistTime(e.target.value)} />
                    <Form.Control.Feedback type='invalid'>กรุณาระบุเวลาสมัคร</Form.Control.Feedback>
                </Form.Group>
            </Row>
            
            <Row className='mb-3'>
                <Form.Group as={Col} md={6} controlId='validateRole'>
                    <Form.Label>User Role (สิทธิ์การใช้งาน)</Form.Label>
                    <Form.Select required value={roleId} onChange={(e) => setRoleId(e.target.value)}>
                        <option value="">เลือกสิทธิ์...</option>
                        {
                            roleStore.map((role) => (
                                <option key={role.role_id} value={role.role_id}>{role.role_name}</option>
                            ))
                        }
                    </Form.Select>
                    <Form.Control.Feedback type='invalid'>กรุณาเลือกสิทธิ์การใช้งาน</Form.Control.Feedback>
                </Form.Group>
            </Row>

            <Row className="mt-4">
                <Col md={3}>
                    <Button type='submit' variant={props.op == "ADD" ? "success" : "primary"} className="w-100">
                        {props.op == "ADD" ? "Register Member" : "Save Changes"}
                    </Button>
                </Col>
            </Row>
        </Form>
    );
}