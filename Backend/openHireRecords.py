from flask import Blueprint, jsonify
from db import get_connection

# Populate order status lookup list
openHireRecords_bp = Blueprint("openHireRecords", __name__)

@openHireRecords_bp.route("/openHireRecords", methods=["GET"])
def getOpenHireRecords():
    conn = get_connection()
    cursor = conn.cursor()

    try:
        cursor.execute(
        """
        SELECT 
            HIRE.HIRETABLEID,
            HIRE.HIRETEXT,
            HIRE.HIREDATE,
            STATUS.DESCRIPTION  ,
            CUST.CUSTNAME,
            RESOURCE.RESOURCEDESCRIPTION
        FROM 
            HIRETABLE AS HIRE
        JOIN
            HIRESTATUSTABLE AS STATUS
        ON
            HIRE.HIRESTATUSTABLEID = STATUS.HIRESTATUSTABLEID
        JOIN
            ORDERLINETABLE AS LINES
        ON
            LINES.ORDERLINETABLEID = HIRE.ORDERLINETABLEID
        JOIN
            ORDERTABLE AS ORDERS 
        ON
            ORDERS.ORDERTABLEID = LINES.ORDERTABLEID
        JOIN
            CUSTTABLE AS CUST
        ON
            CUST.CUSTTABLEID = ORDERS.CUSTTABLEID
        JOIN
	        RESOURCETABLE AS RESOURCE
        ON
	        RESOURCE.RESOURCETABLEID = LINES.RESOURCETABLEID
        WHERE
            STATUS.DESCRIPTION  = 'Scheduled'
        """
        )
        # Property names must match the names used in React
        openHireRecords = [
            {"hireTableId": row[0], 
             "hireText": row[1], 
             "hiredate": row[2], 
             "status": row[3],
             "custName": row[4],
             "resourceName": row[5]} 
            for row in cursor.fetchall()
        ]
    finally:
        cursor.close()
        conn.close()
    # Return order status list to React
    return jsonify({"openHireRecords": openHireRecords})




  