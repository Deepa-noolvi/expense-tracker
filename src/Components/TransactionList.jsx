import React from "react";

export default function TransactionList({

    transactions,
    deleteTransaction

}) {

    return (

        <div>

            <h2>Transactions</h2>

            <ul className="transaction-list">

                {

                    transactions.map((transaction,index)=>(

                        <li key={index}>

                            <div>

                                <strong>

                                    {transaction.description}

                                </strong>

                                <br/>

                                ₹{transaction.amount}

                                <br/>

                                {transaction.type}

                                <br/>

                                📂 {transaction.category}

                                <br/>

                                📅 {transaction.date}

                            </div>

                            <button
                                onClick={()=>deleteTransaction(index)}
                            >

                                Delete

                            </button>

                        </li>

                    ))

                }

            </ul>

        </div>

    );

}