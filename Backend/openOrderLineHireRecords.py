from flask import Blueprint, jsonify
from db import get_connection

openOrderLineHireRecords_bp = Blueprint("openOrderLineHireRecords", __name__)

@openOrderLineHireRecords_bp.route("/openOrderLineHireRecords", methods=["GET"])
def getOpenOrderLineHireRecords():
    conn = get_connection()
    cursor = conn.cursor()

    try:
        cursor.execute(
        """
        SELECT 
            OL.ORDERLINETABLEID,
            HT.HIRETABLEID,
            CASE
            WHEN HT.HIRETABLEID IS NULL THEN FALSE
            ELSE TRUE
        END AS HIREEXISTS,
            HT.HIRETEXT,
            HT.HIREDATE,
            HT.PLANNEDRETURNDATE,
            CT.CUSTNAME,
            RT.RESOURCEDESCRIPTION,
            HT.HIRESTATUSTABLEID 
          
        FROM 
            ORDERTABLE AS OT
        JOIN
            ORDERLINETABLE AS OL
        ON
            OL.ORDERTABLEID = OT.ORDERTABLEID
        LEFT OUTER JOIN
            HIRETABLE AS HT
        ON
            HT.ORDERLINETABLEID =  OL.ORDERLINETABLEID
        JOIN
            CUSTTABLE AS CT
        ON
            CT.CUSTTABLEID = OT.CUSTTABLEID
        JOIN
            RESOURCETABLE AS RT
        ON
            RT.RESOURCETABLEID = OL.RESOURCETABLEID
        LEFT OUTER JOIN
            HIRESTATUSTABLE AS HS
        ON
            HS.HIRESTATUSTABLEID = HT.HIRESTATUSTABLEID
        WHERE	
        (
            HT.HIRETABLEID IS NULL
            OR
            HS.DESCRIPTION NOT IN ('Complete', 'Cancelled')
        )
        """
        )
        # Property names must match the names used in React
        openOrderLineHireRecords = [
            {"orderLineTableId":    row[0],
             "hireTableId":         row[1], 
             "hireExists":          row[2],
             "hireText":            row[3], 
             "hireDate":            row[4],
             "plannedReturnDate":   row[5],
             "custName":            row[6],
             "resourceName":        row[7],
             "hireStatus":          row[8],
            } 
            for row in cursor.fetchall()
        ]
    finally:
        cursor.close()
        conn.close()
    # Return order status list to React
    return jsonify({"openOrderLineHireRecords": openOrderLineHireRecords})




  