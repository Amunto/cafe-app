"use client"

import { getMenuDetail, uploadMenuImage } from "@/app/api/menu_api";
import { useEffect, useState } from "react"
import { Form, Row, Col, Button } from "react-bootstrap";

export default function UploadImageForm(props){
    const [imageUrl, setImageUrl] = useState("");
    const [selectedFile, setSelectedFile] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [reloadImage, setReloadImage] = useState(0);

    useEffect(() => {
        async function fetchData() {
            const response = await getMenuDetail(props.menuId);
            if(response.data && response.data.length > 0){
                setImageUrl(response.data[0].image_url);
            }
        }

        fetchData();
    }, [reloadImage]);

    const onShowUploadFrom = () => {
        setShowForm(true);
    }

    const onHideUploadForm = () => {
        setShowForm(false);
    }

    const onUploadImage = async () => {
        const formData = new FormData();
        formData.append('file', selectedFile);

        
        const response = await uploadMenuImage(props.menuId, formData);
        setShowForm(false);
        setReloadImage(reloadImage + 1); 
    }
    
    const onFileSelected = (e) => {
        if(e.target.files.length > 0){
            setSelectedFile(e.target.files[0]);
        }
    }

    
    if(!showForm){
        return (
            <div className="container-md m-auto">
        
                <img src={`${process.env.NEXT_PUBLIC_SERVER_MENU_IMAGE}/${imageUrl}`} width={200} className="mb-3 rounded" />
                <br/>
                <Button type="button" onClick={onShowUploadFrom}>upload Image</Button>
            </div>
        );
    }

    return(
        <div className="container-md m-auto">
            <Form>
                <Row>
                    <Form.Group as={Col} md="3" controlId="formImage" className="mb-3">
                        <Form.Label>เลือกรูปภาพเมนู</Form.Label>
                        <Form.Control
                            type="file"
                            name="file"
                            onChange={onFileSelected} />
                        <Button
                            type="button"
                            className="mt-3"
                            onClick={onUploadImage}>Upload</Button>
                        <Button
                            type="button"
                            className="mt-3 ms-3"
                            variant="secondary"
                            onClick={onHideUploadForm}>Cancel</Button>
                    </Form.Group>
                </Row>
            </Form>
        </div>
    );
}