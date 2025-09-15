import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../../AuthProvider/AuthProvider";
import { collection, getDocs } from "firebase/firestore";
import { Link } from "react-router-dom";

const Report = () => {
    const { db } = useContext(AuthContext)
    const [paymentData, setPaymentData] = useState()

    useEffect(() => {
        const fetchData = async () => {
            try {
                const querySnapshot = await getDocs(collection(db, "payments"));
                const data = [];
                querySnapshot.forEach((doc) => {
                    data.push({ id: doc.id, ...doc.data() });
                });
                setPaymentData(data)
            } catch (error) {
                console.error("Error fetching data:", error);
            }
        };

        fetchData();
    }, [db]);

    return (
        <div className="container mx-auto">

            <div className="overflow-x-auto">
                <table className="table">
                    <thead>
                        <tr>
                            <th>
                                <label>
                                    #
                                </label>
                            </th>
                            <th>Name</th>
                            <th>Mobile</th>
                            <th>TransactionId</th>
                            <th>Amount</th>
                            <th>Details</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            paymentData?.map((payment, i) =>

                                <tr key={i}>
                                    <th>
                                        <label>
                                            {i + 1}
                                        </label>
                                    </th>
                                    <td>
                                        <div className="flex items-center gap-3">
                                            <div>
                                                <div className="font-bold">{payment?.userName} </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td>{payment?.mobileNumber}</td>
                                    <td>{payment?.transactionId}</td>
                                    <td>{payment?.amount}</td>
                                    <th>
                                        <Link to={`/event/${payment?.eventId}`}><button className="btn btn-xs mb-2">Details Event</button></Link>
                                    </th>
                                </tr>
                            )
                        }
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Report;