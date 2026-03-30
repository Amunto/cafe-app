"use client"

import { useState, useEffect } from "react";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Pie } from "react-chartjs-2";
// เปลี่ยน API เป็น countSellByStatus จาก menu_api
import { countSellByStatus } from "@/app/api/menu_api"; 


export default function CountSellByStatusChart(){
    ChartJS.register(ArcElement, Tooltip, Legend);

    const [chartData, setChartData] = useState({});
    const [isStoreLoaded, setIsStoreLoaded] = useState(false);

    useEffect(() => {
        async function fetchData() {
            const response = await countSellByStatus();
            console.log(response);

            var labels = [];
            var data = [];

            response.data.forEach(element => {
                labels.push(element.sell_status_name); 
                data.push(element.count_sell);
            });

            setChartData({
                labels: labels,
                datasets: [
                    {
                        label: '# of Orders', // เปลี่ยน Label ให้ตรงบริบท
                        data: data,
                        backgroundColor: [
                            'rgba(255, 99, 132, 0.2)',
                            'rgba(54, 162, 235, 0.2)',
                            'rgba(255, 206, 86, 0.2)', // เพิ่มสีเผื่อกรณีมีหลายสถานะ
                        ],
                        borderColor: [
                            'rgba(255, 99, 132, 1)',
                            'rgba(54, 162, 235, 1)',
                            'rgba(255, 206, 86, 1)',
                        ],
                        borderWidth: 1,
                    },
                ],
            });

            setIsStoreLoaded(true);
        }

        fetchData();
    }, []);

    if(!isStoreLoaded){
        return (<>Loading</>);
    }

    return (
        <div className="container-md m-auto w-75">
            <Pie data={chartData} />
        </div>
    );
}