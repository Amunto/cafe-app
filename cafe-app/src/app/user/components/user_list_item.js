"use client"

import Link from "next/link";

export default function UserListItem(props) {

    const onDelete = () => {
        props.onDelete(props.data.user_id);
    }

    return (
        <div>
            <div className="row border-top p-2">
                <div className="col-4">
                    {props.data.first_name}
                </div>
                <div className="col-8">
                    <div className="mt-2 text-primary fs-4">
                        {`${props.data.first_name} ${props.data.last_name}`}
                    </div>
                    <div>
                        Username: {props.data.username}
                    </div>
                    <div>
                        Role: {props.data.role_id === 1 ? "พนักงาน" : "ลูกค้า"}
                    </div>
                    <div>
                        {props.data.regist_date}
                    </div>
                </div>
            </div>

            <div className="row mt-2">
                <div className="col-4"></div>
                <div className="col-8">
                    <Link href={`/user/${props.data.user_id}`}>View</Link>
                    <Link href={`/user/update/${props.data.user_id}`} className="ms-3">Edit</Link>
                    <button 
                        type="button" 
                        className="btn btn-sm btn-outline-danger ms-2" 
                        onClick={onDelete}
                    >
                        Remove
                    </button>
                </div>
            </div>
        </div>
    );
}