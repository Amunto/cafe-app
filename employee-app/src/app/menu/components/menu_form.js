"use client"

import { useState, useEffect } from "react"
import { getFormDataForAdd, getFormDataForUpdate } from "@/app/api/menu_api"; 
import { Form, Row, Col, Button } from 'react-bootstrap';

export default function MenuForm(props){
    const [categoryStore, setCategoryStore] = useState([]);

    const [validated, setValidated] = useState(false);
    const [menuId, setMenuId] = useState("");
    const [categoryId, setCategoryId] = useState(0);
    const [menuName, setMenuName] = useState("");
    const [menuPrice, setMenuPrice] = useState(0);
    const [description, setDescription] = useState("");

    useEffect(() => {
        async function fetchData(){
            if(props.op == "ADD"){
                const d = await getFormDataForAdd();
                console.log(d);
                setCategoryStore(d.data.category_store || []);
            } else {
                const d = await getFormDataForUpdate(props.menuId);
                console.log(d);
                setCategoryStore(d.data.category_store || []);

                const menuData = d.data.menu_data[0];

                setMenuId(menuData.menu_id);
                setCategoryId(menuData.category_id);
                setMenuName(menuData.menu_name);
                setMenuPrice(menuData.menu_price);
                setDescription(menuData.description || "");
            }
        }

        fetchData();
    }, [props.op, props.menuId]);

    const onSubmit = (event) => {
        event.preventDefault(); 
        const form = event.currentTarget;

        if(form.checkValidity() === false){
            event.stopPropagation();
        } else {
            const data = {
                menu_id: menuId,
                category_id: categoryId,
                menu_name: menuName,
                menu_price: menuPrice,
                description: description
            }

            props.onSave(data);
        }

        setValidated(true);
    };

    return(
        <Form noValidate validated={validated} onSubmit={onSubmit} className="container m-auto">
            <Row className='mb-3'>
                <Form.Group as={Col} controlId='validateMenuId'>
                    <Form.Label>Menu ID</Form.Label>
                    <Form.Control
                        required
                        type='text'
                        maxLength={10}
                        value={menuId}
                        placeholder='Menu ID'
                        readOnly={ (props.op == "ADD") ? false: true }
                        onChange={(e) => setMenuId(e.target.value)}
                    />
                    <Form.Control.Feedback type='invalid'>กรุณากรอก Menu ID</Form.Control.Feedback>
                </Form.Group>

                <Form.Group as={Col} controlId='validateCategory'>
                    <Form.Label>Category</Form.Label>
                    <Form.Select required value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
                        <option value="">เลือกหมวดหมู่</option>
                        {
                            categoryStore.map((cat) => (
                                <option key={cat.category_id} value={cat.category_id}>{cat.category_name}</option>
                            ))
                        }
                    </Form.Select>
                    <Form.Control.Feedback type='invalid'>กรุณาเลือกหมวดหมู่</Form.Control.Feedback>
                </Form.Group>
            </Row>

            <Row className='mb-3'>
                <Form.Group as={Col} controlId='validateMenuName'>
                    <Form.Label>Menu Name</Form.Label>
                    <Form.Control
                        required
                        type='text'
                        value={menuName}
                        placeholder='Menu name'
                        onChange={(e) => setMenuName(e.target.value)} />
                    <Form.Control.Feedback type='invalid'>กรุณากรอกชื่อเมนู</Form.Control.Feedback>
                </Form.Group>

                <Form.Group as={Col} controlId='validateMenuPrice'>
                    <Form.Label>Price (THB)</Form.Label>
                    <Form.Control
                        required
                        type='number'
                        min={0}
                        value={menuPrice}
                        placeholder='Price'
                        onChange={(e) => setMenuPrice(e.target.value)} />
                    <Form.Control.Feedback type='invalid'>กรุณากรอกราคา</Form.Control.Feedback>
                </Form.Group>
            </Row>

            <Row className='mb-3'>
                <Form.Group as={Col} controlId='validateDescription'>
                    <Form.Label>Description (Optional)</Form.Label>
                    <Form.Control
                        as="textarea"
                        rows={3}
                        value={description}
                        placeholder='รายละเอียดเมนู...'
                        onChange={(e) => setDescription(e.target.value)} />
                </Form.Group>
            </Row>

            <Row>
                <Col md={3}>
                    <Button type='submit' variant="primary">Save Menu</Button>
                </Col>
            </Row>
        </Form>
    );
}