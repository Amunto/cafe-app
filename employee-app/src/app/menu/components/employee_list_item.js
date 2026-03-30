"use client"

import Link from "next/link";

export default function MenuListItem(props) {

    const onDelete = () => {
        props.onDelete(props.data.menu_id);
    }

    return (
        <div>
            <div className="row border-top p-2">
                <div className="col-4">
                    
                    <img src={`${process.env.NEXT_PUBLIC_SERVER_MENU_IMAGE}/${props.data.image_url}`} width={50} height={50} className="rounded" />
                </div>
                <div className="col-8">
                    <div className="mt-2 text-primary fs-4">
                        {`${props.data.menu_name}`}
                    </div>
                    <div className="">
                        ราคา: {props.data.menu_price} บาท
                    </div>
                </div>
            </div>

            <div className="row mt-2">
                <div className="col-4"></div>
                <div className="col-8">
                    
                    <Link href={`/menu/${props.data.menu_id}`}>View</Link>
                    <Link href={`/menu/update/${props.data.menu_id}`} className='ms-3'>Edit</Link>
                    <button type="button" className="btn btn-sm btn-outline-danger ms-2" onClick={onDelete}>
                        Remove
                    </button>
                </div>
            </div>
        </div>
    );
}