from db import get_connection
from flask import Blueprint, request, jsonify

saveHireTransactionRecord_bp = Blueprint("saveHireTransactionRecord", __name__)


@saveHireTransactionRecord_bp.route("/saveHireTransactionRecord", methods=["POST"])
def saveHireTransactionRecord():

    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({
            "error": "Expected a JSON object."
        }), 400

    print("Received:", data)

    hireTableId = data.get("hireTableId")
    SelectedHireTransactionTypeTableId = data.get("selectedHireTransactionTypeTableId")
    notes = data.get("notes")
    transactionDate = data.get("transactionDate")
    amount = data.get("amount")

    conn = get_connection()
    cursor = conn.cursor()
   
    try:
        
        cursor.execute(
            """
            INSERT INTO HIRETRANSACTIONTABLE
            (
                HIRETABLEID,
                HIRETRANSACTIONTYPETABLEID,
                TRANSACTIONDATE,
                NOTES,
                AMOUNT
            )
            VALUES (%s, %s, %s, %s, %s)
            RETURNING HIRETRANSACTIONTABLEID;
            """,
            (
                hireTableId,
                SelectedHireTransactionTypeTableId,
                transactionDate,
                notes if notes else "",
                amount
            )
        )

        
        hireTransactionTableId = cursor.fetchone()[0]

        conn.commit()

        return jsonify({
            "message": "New hire transaction created successfully",
            "HireTransactionTableId": hireTransactionTableId
        }), 201

    except Exception as e:

        conn.rollback()

        print("INSERT FAILED:", str(e))

        return jsonify({
            "error": str(e)
        }), 500

    finally:

        cursor.close()
        conn.close()