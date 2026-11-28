from flask import Blueprint, jsonify
from db import get_connection

# BuildCustomer
selectedCustomer_bp = Blueprint("selectedCustomer", __name__)

@selectedCustomer_bp.route("/selectedCustomer/<orderLineId>", methods=["GET"])
def get_open_hire_Lines(orderLineId):
    conn = get_connection()
    cursor = conn.cursor()

    try:
        cursor.execute(
            """
            SELECT 
                CUST.CUSTNAME,
                CUST.CUSTPHONE,
                CUST.EMAIL,
                CUST.ADDRESSONE,
                CUST.ADDRESSTWO,
                CUST.ADDRESSTHREE,
                CUST.POSTCODE
            FROM 
                ORDERLINETABLE AS LINES
            JOIN
                ORDERTABLE AS ORDERS
            ON
                ORDERS.ORDERTABLEID = LINES.ORDERTABLEID
            JOIN
                CUSTTABLE AS CUST
            ON 
                CUST.CUSTTABLEID = ORDERS.CUSTTABLEID
            WHERE
                LINES.ORDERLINETABLEID = %s
            """,
            (orderLineId,)
        )
        # Build JSON from query
        customerRecord = [
            {"custName": row[0], 
             "custPhone": row[1], 
             "custEmail": row[2], 
             "custAddressOne": row[3],
             "custAddressTwo": row[4],
             "custAddressThree": row[5],
             "custAddressPostCode": row[6],} 
            for row in cursor.fetchall()
        ]
    finally:
        cursor.close()
        conn.close()
    # Return order status list to React
    return jsonify({"customerRecord": customerRecord})