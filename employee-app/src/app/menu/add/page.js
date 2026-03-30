"use client"

import { addMenu } from "@/app/api/menu_api"; 
import { redirect } from "next/navigation";
import MenuForm from "../components/menu_form"; 


export default function AddMenuForm(){
    const onSave = async (data) => {
        
        const response = await addMenu(
            data.menu_id, 
            data.menu_name, 
            data.menu_price
        );
        
        if(response.result){
            
            redirect("/menu");
        }
    }

    return(
        <MenuForm op={"ADD"} onSave={onSave} />
    );
}



/*"use client"

import { useState, useEffect } from "react";
import { addEmployee, getFormDataForAdd } from "@/app/api/employee_api";
import { Form, Row, Col, Button } from 'react-bootstrap';
import { redirect } from "next/navigation";

export default function EmployeeForm(props){

    const [namePrefixStore, setNamePrefixStore] = useState([]);
    const [workplaceStore, setWorkplaceStore] = useState([]);

    const [validated, setValidated] = useState([false]);
    const [empId, setEmpId] = useState("");
    const [namePrefixId, setNamePrefixId] = useState(0);
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [workplaceId, setWorkplaceId] = useState(0);
    const [salary, setSalary] = useState(0);
    const [birthDate, setBirthDate] = useState("");
    const [birthTime, setBirthTime] = useState("");

    useEffect(() => {
        async function fetchData(){
            const d = await getFormDataForAdd();
            setNamePrefixStore(d.data.name_prefix_store);
            setWorkplaceStore(d.data.workplace_store);

            console.log(d);
        }

        fetchData();
    }, []);

    const onSubmit = (event) => {
        const form = event.currentTarget;
        event.preventDefault();

        if(form.checkValidity() === false){
            event.stopPropagation();
        } else{
            doAddEmployee();
        }

        setValidated(true);
    };

    const doAddEmployee = async() => {
        const bd = `${birthDate} ${birthTime}`;

        const response = await addEmployee(empId, namePrefixId, firstName, lastName, bd, workplaceId, salary);

        if(response.result){
            redirect("/employee");
        }
};

    return(
        <Form noValidate validated={validated} onSubmit={onSubmit} className="container m-auto">
            <Row className='mb-3'>
                <Form.Group as={Col} controlId='validateEmpId'>
                    <Form.Label>Employee ID</Form.Label>
                    <Form.Control
                        required
                        type='number'
                        min={0}
                        value={empId}
                        placeholder='Employee ID'
                        onChange={(e) => setEmpId(e.target.value)} />
                    <Form.Control.Feedback type='invalid'>กรุณากรอก Employee ID</Form.Control.Feedback>
                </Form.Group>
                <Form.Group as={Col} controlId='validateNamePrefix'>
                    <Form.Label>Name Prefix</Form.Label>
                    <Form.Select required value={namePrefixId} onChange={(e) => setNamePrefixId(e.target.value)}>
                        {
                            namePrefixStore.map((np) => (
                                <option key={np.prefix_id} value={np.prefix_id}>{np.prefix_name}</option>
                            ))
                        }
                    </Form.Select>

                    <Form.Control.Feedback type='invalid'>กรุณากรอกเลือก Name Prefix</Form.Control.Feedback>
                </Form.Group>
            </Row>

            <Row className='mb-3'>
                <Form.Group as={Col} controlId='validateFirstName'>
                    <Form.Label>First Name</Form.Label>
                    <Form.Control
                        required
                        type='text'
                        min={0}
                        value={firstName}
                        placeholder='First name'
                        onChange={(e) => setFirstName(e.target.value)} />
                    <Form.Control.Feedback type='invalid'>กรุณากรอก First name</Form.Control.Feedback>
                </Form.Group>
                <Form.Group as={Col} controlId='validateLastName'>
                    <Form.Label>Last Name</Form.Label>
                    <Form.Control
                        required
                        type='text'
                        min={0}
                        value={lastName}
                        placeholder='Last name'
                        onChange={(e) => setLastName(e.target.value)} />
                    <Form.Control.Feedback type='invalid'>กรุณากรอก Last name</Form.Control.Feedback>
                </Form.Group>
            </Row>

            <Row className='mb-3'>
                <Form.Group as={Col} controlId='validateBirthDate'>
                    <Form.Label>Birth Date</Form.Label>
                    <Form.Control
                        required
                        type='date'
                        value={birthDate}
                        placeholder='Birth date'
                        onChange={(e) => setBirthDate(e.target.value)} />
                    <Form.Control.Feedback type='invalid'>กรุณากรอก Birth Date</Form.Control.Feedback>
                </Form.Group>
                <Form.Group as={Col} controlId='validateBirthTime'>
                    <Form.Label>Birth Time</Form.Label>
                    <Form.Control
                        required
                        type='time'
                        value={birthTime}
                        placeholder='Birth time'
                        step={1}
                        onChange={(e) => setBirthTime(e.target.value)} />
                    <Form.Control.Feedback type='invalid'>กรุณากรอก Birth Time</Form.Control.Feedback>
                </Form.Group>
            </Row>

            <Row className='mb-3'>
                <Form.Group as={Col} controlId='validateWorkplace'>
                    <Form.Label>Place</Form.Label>
                    <Form.Select required value={workplaceId} onChange={(e) => setWorkplaceId(e.target.value)}>
                        {
                            workplaceStore.map((wp) => (
                                <option key={wp.place_id} value={wp.place_id}>
                                    {`${wp.place_name}, ${wp.county_name}, ${wp.city_name}, ${wp.state_id}`}
                                </option>
                            ))
                        }
                    </Form.Select>
                    <Form.Control.Feedback type='invalid'>กรุณากรอกเลือก Place</Form.Control.Feedback>
                </Form.Group>
                <Form.Group as={Col} controlId='validateSalary'>
                    <Form.Label>Salary</Form.Label>
                    <Form.Control
                        required
                        type='number'
                        min={0}
                        value={salary}
                        placeholder='Salary'
                        onChange={(e) => setSalary(e.target.value)} />
                    <Form.Control.Feedback type='invalid'>กรุณากรอก Salary</Form.Control.Feedback>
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
*/