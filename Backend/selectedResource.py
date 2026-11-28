from flask import Blueprint, jsonify
from db import get_connection

# BuildResource
selectedResource_bp = Blueprint("selectedResource", __name__)

@selectedResource_bp.route("/selectedResource/<orderLineId>", methods=["GET"])
def get_open_hire_Lines(orderLineId):
    conn = get_connection()
    cursor = conn.cursor()

    try:
        cursor.execute(
        """
        SELECT 
            RESOURCE.RESOURCECODE,
            RESOURCE.RESOURCEDESCRIPTION,
            RESOURCETYPE.TYPENAME
 	    FROM 
		    ORDERLINETABLE AS LINES
	    JOIN
		    RESOURCETABLE AS RESOURCE
	    ON 
		    RESOURCE.RESOURCETABLEID = LINES.RESOURCETABLEID
	    JOIN
		    RESOURCETYPETABLE AS RESOURCETYPE
	    ON
		    RESOURCETYPE.RESOURCETYPETABLEID = RESOURCE.RESOURCETYPETABLEID
	    WHERE 
		    LINES.ORDERLINETABlEID =  %s
        """,
            (orderLineId,)
        )
        # Build JSON from query
        resourceRecord = [
            {"resourceCode": row[0], 
             "resourceDescription": row[1], 
             "resourceTypeName": row[2],} 
            for row in cursor.fetchall()
        ]
    finally:
        cursor.close()
        conn.close()
    # Return order status list to React
    return jsonify({"resourceRecord": resourceRecord})