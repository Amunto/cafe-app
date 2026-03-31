"use client"

import { useState, useEffect } from "react"
import { Form, Row, Col, Button } from 'react-bootstrap';

export default function MenuForm(props){
    const [validated, setValidated] = useState(false);
    const [menuId, setMenuId] = useState("");
    const [menuName, setMenuName] = useState("");
    const [menuPrice, setMenuPrice] = useState(0);
    const [menuImage, setMenuImage] = useState("");

    useEffect(() => {
        async function fetchData(){
            if(props.op !== "ADD" && props.data){
                const menuData = props.data;

                setMenuId(menuData.menu_id);
                setMenuName(menuData.menu_name);
                setMenuPrice(menuData.menu_price);
                setMenuImage(menuData.menu_image);
            }
        }

        fetchData();
    }, [props.op]);

    const onSubmit = (event) => {
        event.preventDefault(); 
        const form = event.currentTarget;

        if(form.checkValidity() === false){
            event.stopPropagation();
        } else{
            const data = {
                menu_id: menuId,
                menu_name: menuName,
                menu_price: menuPrice, // แปลงเป็น ตัวเลข
                menu_image: menuImage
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
                        value={menuId}
                        placeholder='Menu ID'
                        readOnly={ (props.op === "ADD") ? false: true }
                        onChange={(e) => setMenuId(e.target.value)}
                    />
                    <Form.Control.Feedback type='invalid'>กรุณากรอก Menu ID</Form.Control.Feedback>
                </Form.Group>
            </Row>

            <Row className='mb-3'>
                <Form.Group as={Col} controlId='validateMenuName'>
                    <Form.Label>Menu Name</Form.Label>
                    <Form.Control
                        required
                        type='text'
                        value={menuName}
                        placeholder='Menu Name'
                        onChange={(e) => setMenuName(e.target.value)} />
                    <Form.Control.Feedback type='invalid'>กรุณากรอก Menu Name</Form.Control.Feedback>
                </Form.Group>
            </Row>

            <Row className='mb-3'>
                <Form.Group as={Col} controlId='validateMenuPrice'>
                    <Form.Label>Menu Price</Form.Label>
                    <Form.Control
                        required
                        type='number'
                        min={0}
                        value={menuPrice}
                        placeholder='Menu Price'
                        onChange={(e) => setMenuPrice(e.target.value)} />
                    <Form.Control.Feedback type='invalid'>กรุณากรอก Menu Price</Form.Control.Feedback>
                </Form.Group>
            </Row>

            <Row className='mb-3'>
                <Form.Group as={Col} controlId='validateMenuImage'>
                    <Form.Label>Menu Image</Form.Label>
                    <Form.Control
                        type='text'
                        value={menuImage}
                        placeholder='Menu Image'
                        onChange={(e) => setMenuImage(e.target.value)} />
                </Form.Group>
            </Row>

            <Row>
                <Col md={3}>
                    <Button type='submit'>Save</Button>
                </Col>
            </Row>
        </Form>
    );
}