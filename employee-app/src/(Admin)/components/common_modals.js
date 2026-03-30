"use client"

import { Button, Modal } from "react-bootstrap";

export function ConfirmModal(props){
    return(
        <Modal show={props.show} onHide={props.onHide}>
            <Modal.Header closeButton>
                <Modal.Title>{props.tile}</Modal.Title>
            </Modal.Header>

            <Modal.Body>
                <p>{props.message}</p>
            </Modal.Body>

            <Modal.Footer>
                <Button variant="primary" onClick={props.onConfirm}>ตกลง</Button>
                <Button variant="secondary" onClick={props.onCancel}>ยกเลิก</Button>
            </Modal.Footer>
        </Modal>
    );
}

export function ErrorModal(props){
    return(
        <Modal show={props.show} onHide={props.onHide}>
            <Modal.Header closeButton>
                <Modal.Title>{props.tile}</Modal.Title>
            </Modal.Header>

            <Modal.Body>
                <p>{props.message}</p>
            </Modal.Body>

            <Modal.Footer>
                <Button variant="primary" onClick={props.onConfirm}>ตกลง</Button>
                <Button variant="secondary" onClick={props.onCancel}>ยกเลิก</Button>
            </Modal.Footer>
        </Modal>
    );
}