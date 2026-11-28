from flask import Blueprint

customerDetails_bp = Blueprint(
    "customerDetails",
    __name__
)

@customerDetails_bp.route('/customerDetails/<orderLineId>')
def getCustomerDetails(orderLineId):
    return {
        "orderLineId": orderLineId
    }