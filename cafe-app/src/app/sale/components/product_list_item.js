"use client"

export default function ProductListItem(props) {

    const onAdd = () => {
        props.onAdd(props.data.menu_id);
    }

    return (
        <div>
            <div className="row border-top p-2">
                
                <div className="col-8">
                    <div className="mt-2 text-primary fs-4">
    {props.data.menu_name}
</div>

<div>
    ราคา: {props.data.menu_price} บาท
</div>
                </div>
            </div>

            <div className="row mt-2">
                <div className="col-4"></div>
                <div className="col-8">

                    <button 
                        type="button" 
                        className="btn btn-sm btn-success ms-3" 
                        onClick={onAdd}
                    >
                        เพิ่มลงตะกร้า
                    </button>
                </div>
            </div>
        </div>
    );
}