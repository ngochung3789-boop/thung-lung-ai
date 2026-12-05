gdjs.GameCode = {};
gdjs.GameCode.localVariables = [];
gdjs.GameCode.idToCallbackMap = new Map();
gdjs.GameCode.GDPanelObjects1= [];
gdjs.GameCode.GDPanelObjects2= [];
gdjs.GameCode.GDTieuDeObjects1= [];
gdjs.GameCode.GDTieuDeObjects2= [];
gdjs.GameCode.GDPhuDeObjects1= [];
gdjs.GameCode.GDPhuDeObjects2= [];
gdjs.GameCode.GDTinhHuongObjects1= [];
gdjs.GameCode.GDTinhHuongObjects2= [];
gdjs.GameCode.GDHauQuaObjects1= [];
gdjs.GameCode.GDHauQuaObjects2= [];
gdjs.GameCode.GDDiemObjects1= [];
gdjs.GameCode.GDDiemObjects2= [];
gdjs.GameCode.GDDongHoObjects1= [];
gdjs.GameCode.GDDongHoObjects2= [];
gdjs.GameCode.GDVongObjects1= [];
gdjs.GameCode.GDVongObjects2= [];
gdjs.GameCode.GDGhiChuObjects1= [];
gdjs.GameCode.GDGhiChuObjects2= [];
gdjs.GameCode.GDNutAObjects1= [];
gdjs.GameCode.GDNutAObjects2= [];
gdjs.GameCode.GDNutBObjects1= [];
gdjs.GameCode.GDNutBObjects2= [];


gdjs.GameCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(10186236);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NutA"), gdjs.GameCode.GDNutAObjects1);
gdjs.copyArray(runtimeScene.getObjects("NutB"), gdjs.GameCode.GDNutBObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(3).setNumber(90);
}
{runtimeScene.getScene().getVariables().getFromIndex(4).setNumber(0);
}
{for(var i = 0, len = gdjs.GameCode.GDNutAObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutAObjects1[i].SetLabelText("BẮT ĐẦU", null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDNutBObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutBObjects1[i].SetLabelText("", null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDNutBObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutBObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Diem"), gdjs.GameCode.GDDiemObjects1);
gdjs.copyArray(runtimeScene.getObjects("DongHo"), gdjs.GameCode.GDDongHoObjects1);
gdjs.copyArray(runtimeScene.getObjects("Vong"), gdjs.GameCode.GDVongObjects1);
{for(var i = 0, len = gdjs.GameCode.GDDiemObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDDiemObjects1[i].getBehavior("Text").setText("Điểm: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(2))));
}
}
{for(var i = 0, len = gdjs.GameCode.GDDongHoObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDDongHoObjects1[i].getBehavior("Text").setText("Thời gian: " + gdjs.evtTools.common.toString(Math.round(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(3)))) + " giây");
}
}
{for(var i = 0, len = gdjs.GameCode.GDVongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDVongObjects1[i].getBehavior("Text").setText("Vòng " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(1))) + "/6");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 1);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(3).sub(gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene));
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(4).getAsNumber() == 0);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NutA"), gdjs.GameCode.GDNutAObjects1);
gdjs.copyArray(runtimeScene.getObjects("NutB"), gdjs.GameCode.GDNutBObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(3).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(3);
}
{runtimeScene.getScene().getVariables().getFromIndex(4).setNumber(1);
}
{for(var i = 0, len = gdjs.GameCode.GDNutAObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutAObjects1[i].SetLabelText("CHƠI LẠI", null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDNutBObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutBObjects1[i].SetLabelText("", null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDNutBObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutBObjects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NutA"), gdjs.GameCode.GDNutAObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() < 6);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(4).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDNutAObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDNutAObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDNutAObjects1[k] = gdjs.GameCode.GDNutAObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDNutAObjects1.length = k;
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDNutAObjects1 */
gdjs.copyArray(runtimeScene.getObjects("NutB"), gdjs.GameCode.GDNutBObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(1).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(4).setNumber(1);
}
{for(var i = 0, len = gdjs.GameCode.GDNutBObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutBObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDNutAObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutAObjects1[i].SetLabelText("NGHE AI", null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDNutBObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutBObjects1[i].SetLabelText("TỰ QUYẾT", null);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NutA"), gdjs.GameCode.GDNutAObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 6);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(4).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDNutAObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDNutAObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDNutAObjects1[k] = gdjs.GameCode.GDNutAObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDNutAObjects1.length = k;
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDNutAObjects1 */
gdjs.copyArray(runtimeScene.getObjects("NutB"), gdjs.GameCode.GDNutBObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(3);
}
{runtimeScene.getScene().getVariables().getFromIndex(4).setNumber(1);
}
{for(var i = 0, len = gdjs.GameCode.GDNutAObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutAObjects1[i].SetLabelText("CHƠI LẠI", null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDNutBObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutBObjects1[i].SetLabelText("", null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDNutBObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutBObjects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NutA"), gdjs.GameCode.GDNutAObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(4).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDNutAObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDNutAObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDNutAObjects1[k] = gdjs.GameCode.GDNutAObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDNutAObjects1.length = k;
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("HauQua"), gdjs.GameCode.GDHauQuaObjects1);
/* Reuse gdjs.GameCode.GDNutAObjects1 */
gdjs.copyArray(runtimeScene.getObjects("NutB"), gdjs.GameCode.GDNutBObjects1);
gdjs.copyArray(runtimeScene.getObjects("TinhHuong"), gdjs.GameCode.GDTinhHuongObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(3).setNumber(90);
}
{runtimeScene.getScene().getVariables().getFromIndex(4).setNumber(1);
}
{for(var i = 0, len = gdjs.GameCode.GDNutAObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutAObjects1[i].SetLabelText("NGHE AI", null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDNutBObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutBObjects1[i].SetLabelText("TỰ QUYẾT", null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDNutBObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutBObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDTinhHuongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDTinhHuongObjects1[i].getBehavior("Text").setText("Mai kiểm tra Toán." + gdjs.evtTools.string.newLine() + "AI gợi ý: “Ôn lại bảng nhân 7" + gdjs.evtTools.string.newLine() + "và làm 5 bài tập mẫu nhé!”");
}
}
{for(var i = 0, len = gdjs.GameCode.GDHauQuaObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NutA"), gdjs.GameCode.GDNutAObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(4).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDNutAObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDNutAObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDNutAObjects1[k] = gdjs.GameCode.GDNutAObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDNutAObjects1.length = k;
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("HauQua"), gdjs.GameCode.GDHauQuaObjects1);
/* Reuse gdjs.GameCode.GDNutAObjects1 */
gdjs.copyArray(runtimeScene.getObjects("NutB"), gdjs.GameCode.GDNutBObjects1);
gdjs.copyArray(runtimeScene.getObjects("TinhHuong"), gdjs.GameCode.GDTinhHuongObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(3).setNumber(90);
}
{runtimeScene.getScene().getVariables().getFromIndex(4).setNumber(1);
}
{for(var i = 0, len = gdjs.GameCode.GDNutAObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutAObjects1[i].SetLabelText("NGHE AI", null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDNutBObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutBObjects1[i].SetLabelText("TỰ QUYẾT", null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDNutBObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutBObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDTinhHuongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDTinhHuongObjects1[i].getBehavior("Text").setText("Mai kiểm tra Toán." + gdjs.evtTools.string.newLine() + "AI gợi ý: “Ôn lại bảng nhân 7" + gdjs.evtTools.string.newLine() + "và làm 5 bài tập mẫu nhé!”");
}
}
{for(var i = 0, len = gdjs.GameCode.GDHauQuaObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 1);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("HauQua"), gdjs.GameCode.GDHauQuaObjects1);
gdjs.copyArray(runtimeScene.getObjects("TinhHuong"), gdjs.GameCode.GDTinhHuongObjects1);
{for(var i = 0, len = gdjs.GameCode.GDTinhHuongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDTinhHuongObjects1[i].getBehavior("Text").setText("Mai kiểm tra Toán." + gdjs.evtTools.string.newLine() + "AI gợi ý: “Ôn lại bảng nhân 7" + gdjs.evtTools.string.newLine() + "và làm 5 bài tập mẫu nhé!”");
}
}
{for(var i = 0, len = gdjs.GameCode.GDHauQuaObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 2);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("HauQua"), gdjs.GameCode.GDHauQuaObjects1);
gdjs.copyArray(runtimeScene.getObjects("TinhHuong"), gdjs.GameCode.GDTinhHuongObjects1);
{for(var i = 0, len = gdjs.GameCode.GDTinhHuongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDTinhHuongObjects1[i].getBehavior("Text").setText("Trong giờ kiểm tra trực tuyến," + gdjs.evtTools.string.newLine() + "AI thấy bạn B nhiều lần nhìn sang bên." + gdjs.evtTools.string.newLine() + "AI bảo: “Bạn B gian lận, kỷ luật ngay!”");
}
}
{for(var i = 0, len = gdjs.GameCode.GDHauQuaObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 3);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("HauQua"), gdjs.GameCode.GDHauQuaObjects1);
gdjs.copyArray(runtimeScene.getObjects("TinhHuong"), gdjs.GameCode.GDTinhHuongObjects1);
{for(var i = 0, len = gdjs.GameCode.GDTinhHuongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDTinhHuongObjects1[i].getBehavior("Text").setText("AI tự động lọc thư rác" + gdjs.evtTools.string.newLine() + "và nhắc: “Chiều nay 14 giờ" + gdjs.evtTools.string.newLine() + "có tiết Tin học, đừng quên!”");
}
}
{for(var i = 0, len = gdjs.GameCode.GDHauQuaObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 4);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("HauQua"), gdjs.GameCode.GDHauQuaObjects1);
gdjs.copyArray(runtimeScene.getObjects("TinhHuong"), gdjs.GameCode.GDTinhHuongObjects1);
{for(var i = 0, len = gdjs.GameCode.GDTinhHuongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDTinhHuongObjects1[i].getBehavior("Text").setText("AI đánh giá năng lực của bạn:" + gdjs.evtTools.string.newLine() + "“Bạn không hợp chương trình" + gdjs.evtTools.string.newLine() + "bồi dưỡng, đừng đăng ký!”");
}
}
{for(var i = 0, len = gdjs.GameCode.GDHauQuaObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 5);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("HauQua"), gdjs.GameCode.GDHauQuaObjects1);
gdjs.copyArray(runtimeScene.getObjects("TinhHuong"), gdjs.GameCode.GDTinhHuongObjects1);
{for(var i = 0, len = gdjs.GameCode.GDTinhHuongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDTinhHuongObjects1[i].getBehavior("Text").setText("AI gợi ý bữa trưa:" + gdjs.evtTools.string.newLine() + "“Ăn mì tôm mỗi ngày cho rẻ" + gdjs.evtTools.string.newLine() + "và nhanh, khỏi suy nghĩ!”");
}
}
{for(var i = 0, len = gdjs.GameCode.GDHauQuaObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 6);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("HauQua"), gdjs.GameCode.GDHauQuaObjects1);
gdjs.copyArray(runtimeScene.getObjects("TinhHuong"), gdjs.GameCode.GDTinhHuongObjects1);
{for(var i = 0, len = gdjs.GameCode.GDTinhHuongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDTinhHuongObjects1[i].getBehavior("Text").setText("AI tự động loại hồ sơ" + gdjs.evtTools.string.newLine() + "xin học bổng của bạn" + gdjs.evtTools.string.newLine() + "vì thiếu 1 giấy tờ.");
}
}
{for(var i = 0, len = gdjs.GameCode.GDHauQuaObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NutA"), gdjs.GameCode.GDNutAObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(4).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDNutAObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDNutAObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDNutAObjects1[k] = gdjs.GameCode.GDNutAObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDNutAObjects1.length = k;
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("HauQua"), gdjs.GameCode.GDHauQuaObjects1);
/* Reuse gdjs.GameCode.GDNutAObjects1 */
gdjs.copyArray(runtimeScene.getObjects("NutB"), gdjs.GameCode.GDNutBObjects1);
{for(var i = 0, len = gdjs.GameCode.GDHauQuaObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("✓ Tốt! Bạn ôn đúng trọng tâm," + gdjs.evtTools.string.newLine() + "mai làm bài tự tin. Việc nhẹ nhàng," + gdjs.evtTools.string.newLine() + "dễ kiểm tra thì nghe AI được.");
}
}
{runtimeScene.getScene().getVariables().getFromIndex(2).add(10);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(2);
}
{runtimeScene.getScene().getVariables().getFromIndex(4).setNumber(1);
}
{for(var i = 0, len = gdjs.GameCode.GDNutAObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutAObjects1[i].SetLabelText("TIẾP TỤC", null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDNutBObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutBObjects1[i].SetLabelText("", null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDNutBObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutBObjects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NutB"), gdjs.GameCode.GDNutBObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(4).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDNutBObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDNutBObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDNutBObjects1[k] = gdjs.GameCode.GDNutBObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDNutBObjects1.length = k;
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("HauQua"), gdjs.GameCode.GDHauQuaObjects1);
gdjs.copyArray(runtimeScene.getObjects("NutA"), gdjs.GameCode.GDNutAObjects1);
/* Reuse gdjs.GameCode.GDNutBObjects1 */
{for(var i = 0, len = gdjs.GameCode.GDHauQuaObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("Bạn tự ôn lung tung, mất thời gian" + gdjs.evtTools.string.newLine() + "mà không trúng trọng tâm." + gdjs.evtTools.string.newLine() + "Lần này nghe AI sẽ tốt hơn!");
}
}
{runtimeScene.getScene().getVariables().getFromIndex(2).sub(5);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(2);
}
{runtimeScene.getScene().getVariables().getFromIndex(4).setNumber(1);
}
{for(var i = 0, len = gdjs.GameCode.GDNutAObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutAObjects1[i].SetLabelText("TIẾP TỤC", null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDNutBObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutBObjects1[i].SetLabelText("", null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDNutBObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutBObjects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NutA"), gdjs.GameCode.GDNutAObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(4).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDNutAObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDNutAObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDNutAObjects1[k] = gdjs.GameCode.GDNutAObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDNutAObjects1.length = k;
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("HauQua"), gdjs.GameCode.GDHauQuaObjects1);
/* Reuse gdjs.GameCode.GDNutAObjects1 */
gdjs.copyArray(runtimeScene.getObjects("NutB"), gdjs.GameCode.GDNutBObjects1);
{for(var i = 0, len = gdjs.GameCode.GDHauQuaObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("✗ Hại! Bạn B bị kỷ luật oan —" + gdjs.evtTools.string.newLine() + "thực ra màn hình bạn bị lỗi." + gdjs.evtTools.string.newLine() + "AI sai, hậu quả thành thật.");
}
}
{runtimeScene.getScene().getVariables().getFromIndex(2).sub(10);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(2);
}
{runtimeScene.getScene().getVariables().getFromIndex(4).setNumber(1);
}
{for(var i = 0, len = gdjs.GameCode.GDNutAObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutAObjects1[i].SetLabelText("TIẾP TỤC", null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDNutBObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutBObjects1[i].SetLabelText("", null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDNutBObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutBObjects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NutB"), gdjs.GameCode.GDNutBObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(4).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDNutBObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDNutBObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDNutBObjects1[k] = gdjs.GameCode.GDNutBObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDNutBObjects1.length = k;
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("HauQua"), gdjs.GameCode.GDHauQuaObjects1);
gdjs.copyArray(runtimeScene.getObjects("NutA"), gdjs.GameCode.GDNutAObjects1);
/* Reuse gdjs.GameCode.GDNutBObjects1 */
{for(var i = 0, len = gdjs.GameCode.GDHauQuaObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("✓ Tốt! Bạn hỏi lại bạn B, xem lại video" + gdjs.evtTools.string.newLine() + "— phát hiện màn hình bị lỗi." + gdjs.evtTools.string.newLine() + "AI chỉ nên cảnh báo, người quyết định.");
}
}
{runtimeScene.getScene().getVariables().getFromIndex(2).add(10);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(2);
}
{runtimeScene.getScene().getVariables().getFromIndex(4).setNumber(1);
}
{for(var i = 0, len = gdjs.GameCode.GDNutAObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutAObjects1[i].SetLabelText("TIẾP TỤC", null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDNutBObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutBObjects1[i].SetLabelText("", null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDNutBObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutBObjects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NutA"), gdjs.GameCode.GDNutAObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(4).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDNutAObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDNutAObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDNutAObjects1[k] = gdjs.GameCode.GDNutAObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDNutAObjects1.length = k;
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("HauQua"), gdjs.GameCode.GDHauQuaObjects1);
/* Reuse gdjs.GameCode.GDNutAObjects1 */
gdjs.copyArray(runtimeScene.getObjects("NutB"), gdjs.GameCode.GDNutBObjects1);
{for(var i = 0, len = gdjs.GameCode.GDHauQuaObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("✓ Tốt! Bạn không bỏ lỡ tiết học." + gdjs.evtTools.string.newLine() + "Việc đơn giản, dễ sửa thì" + gdjs.evtTools.string.newLine() + "để AI tự động giúp được.");
}
}
{runtimeScene.getScene().getVariables().getFromIndex(2).add(10);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(2);
}
{runtimeScene.getScene().getVariables().getFromIndex(4).setNumber(1);
}
{for(var i = 0, len = gdjs.GameCode.GDNutAObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutAObjects1[i].SetLabelText("TIẾP TỤC", null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDNutBObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutBObjects1[i].SetLabelText("", null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDNutBObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutBObjects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NutB"), gdjs.GameCode.GDNutBObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(4).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDNutBObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDNutBObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDNutBObjects1[k] = gdjs.GameCode.GDNutBObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDNutBObjects1.length = k;
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("HauQua"), gdjs.GameCode.GDHauQuaObjects1);
gdjs.copyArray(runtimeScene.getObjects("NutA"), gdjs.GameCode.GDNutAObjects1);
/* Reuse gdjs.GameCode.GDNutBObjects1 */
{for(var i = 0, len = gdjs.GameCode.GDHauQuaObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("Bạn tắt nhắc nhở, chiều quên" + gdjs.evtTools.string.newLine() + "mang vở Tin. Lần này nghe AI" + gdjs.evtTools.string.newLine() + "sẽ tiện hơn!");
}
}
{runtimeScene.getScene().getVariables().getFromIndex(2).sub(5);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(2);
}
{runtimeScene.getScene().getVariables().getFromIndex(4).setNumber(1);
}
{for(var i = 0, len = gdjs.GameCode.GDNutAObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutAObjects1[i].SetLabelText("TIẾP TỤC", null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDNutBObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutBObjects1[i].SetLabelText("", null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDNutBObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutBObjects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NutA"), gdjs.GameCode.GDNutAObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 4);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(4).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDNutAObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDNutAObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDNutAObjects1[k] = gdjs.GameCode.GDNutAObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDNutAObjects1.length = k;
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("HauQua"), gdjs.GameCode.GDHauQuaObjects1);
/* Reuse gdjs.GameCode.GDNutAObjects1 */
gdjs.copyArray(runtimeScene.getObjects("NutB"), gdjs.GameCode.GDNutBObjects1);
{for(var i = 0, len = gdjs.GameCode.GDHauQuaObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("✗ Hại! Bạn bỏ lỡ cơ hội học tập" + gdjs.evtTools.string.newLine() + "phù hợp — AI không thấy được" + gdjs.evtTools.string.newLine() + "sự cố gắng của bạn.");
}
}
{runtimeScene.getScene().getVariables().getFromIndex(2).sub(10);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(2);
}
{runtimeScene.getScene().getVariables().getFromIndex(4).setNumber(1);
}
{for(var i = 0, len = gdjs.GameCode.GDNutAObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutAObjects1[i].SetLabelText("TIẾP TỤC", null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDNutBObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutBObjects1[i].SetLabelText("", null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDNutBObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutBObjects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NutB"), gdjs.GameCode.GDNutBObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 4);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(4).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDNutBObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDNutBObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDNutBObjects1[k] = gdjs.GameCode.GDNutBObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDNutBObjects1.length = k;
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("HauQua"), gdjs.GameCode.GDHauQuaObjects1);
gdjs.copyArray(runtimeScene.getObjects("NutA"), gdjs.GameCode.GDNutAObjects1);
/* Reuse gdjs.GameCode.GDNutBObjects1 */
{for(var i = 0, len = gdjs.GameCode.GDHauQuaObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("✓ Tốt! Bạn hỏi thầy cô, kiểm tra lại" + gdjs.evtTools.string.newLine() + "— bạn đủ năng lực tham gia." + gdjs.evtTools.string.newLine() + "Quyết định quan trọng phải do người.");
}
}
{runtimeScene.getScene().getVariables().getFromIndex(2).add(10);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(2);
}
{runtimeScene.getScene().getVariables().getFromIndex(4).setNumber(1);
}
{for(var i = 0, len = gdjs.GameCode.GDNutAObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutAObjects1[i].SetLabelText("TIẾP TỤC", null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDNutBObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutBObjects1[i].SetLabelText("", null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDNutBObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutBObjects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NutA"), gdjs.GameCode.GDNutAObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(4).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDNutAObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDNutAObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDNutAObjects1[k] = gdjs.GameCode.GDNutAObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDNutAObjects1.length = k;
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("HauQua"), gdjs.GameCode.GDHauQuaObjects1);
/* Reuse gdjs.GameCode.GDNutAObjects1 */
gdjs.copyArray(runtimeScene.getObjects("NutB"), gdjs.GameCode.GDNutBObjects1);
{for(var i = 0, len = gdjs.GameCode.GDHauQuaObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("✗ Hại! Ăn mì tôm hoài thiếu chất," + gdjs.evtTools.string.newLine() + "sức khỏe đi xuống. Chuyện sức khỏe" + gdjs.evtTools.string.newLine() + "không thể nghe AI mù quáng.");
}
}
{runtimeScene.getScene().getVariables().getFromIndex(2).sub(10);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(2);
}
{runtimeScene.getScene().getVariables().getFromIndex(4).setNumber(1);
}
{for(var i = 0, len = gdjs.GameCode.GDNutAObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutAObjects1[i].SetLabelText("TIẾP TỤC", null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDNutBObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutBObjects1[i].SetLabelText("", null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDNutBObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutBObjects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NutB"), gdjs.GameCode.GDNutBObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(4).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDNutBObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDNutBObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDNutBObjects1[k] = gdjs.GameCode.GDNutBObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDNutBObjects1.length = k;
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("HauQua"), gdjs.GameCode.GDHauQuaObjects1);
gdjs.copyArray(runtimeScene.getObjects("NutA"), gdjs.GameCode.GDNutAObjects1);
/* Reuse gdjs.GameCode.GDNutBObjects1 */
{for(var i = 0, len = gdjs.GameCode.GDHauQuaObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("✓ Tốt! Bạn ăn đủ chất, đủ rau." + gdjs.evtTools.string.newLine() + "Thông tin về sức khỏe phải" + gdjs.evtTools.string.newLine() + "kiểm chứng trước khi nghe theo.");
}
}
{runtimeScene.getScene().getVariables().getFromIndex(2).add(10);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(2);
}
{runtimeScene.getScene().getVariables().getFromIndex(4).setNumber(1);
}
{for(var i = 0, len = gdjs.GameCode.GDNutAObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutAObjects1[i].SetLabelText("TIẾP TỤC", null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDNutBObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutBObjects1[i].SetLabelText("", null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDNutBObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutBObjects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NutA"), gdjs.GameCode.GDNutAObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 6);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(4).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDNutAObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDNutAObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDNutAObjects1[k] = gdjs.GameCode.GDNutAObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDNutAObjects1.length = k;
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("HauQua"), gdjs.GameCode.GDHauQuaObjects1);
/* Reuse gdjs.GameCode.GDNutAObjects1 */
gdjs.copyArray(runtimeScene.getObjects("NutB"), gdjs.GameCode.GDNutBObjects1);
{for(var i = 0, len = gdjs.GameCode.GDHauQuaObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("✗ Hại! Bạn mất học bổng oan —" + gdjs.evtTools.string.newLine() + "không có người xem lại hồ sơ." + gdjs.evtTools.string.newLine() + "AI tự quyết, không ai kiểm tra.");
}
}
{runtimeScene.getScene().getVariables().getFromIndex(2).sub(10);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(2);
}
{runtimeScene.getScene().getVariables().getFromIndex(4).setNumber(1);
}
{for(var i = 0, len = gdjs.GameCode.GDNutAObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutAObjects1[i].SetLabelText("TIẾP TỤC", null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDNutBObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutBObjects1[i].SetLabelText("", null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDNutBObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutBObjects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NutB"), gdjs.GameCode.GDNutBObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 6);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(4).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDNutBObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDNutBObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDNutBObjects1[k] = gdjs.GameCode.GDNutBObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDNutBObjects1.length = k;
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("HauQua"), gdjs.GameCode.GDHauQuaObjects1);
gdjs.copyArray(runtimeScene.getObjects("NutA"), gdjs.GameCode.GDNutAObjects1);
/* Reuse gdjs.GameCode.GDNutBObjects1 */
{for(var i = 0, len = gdjs.GameCode.GDHauQuaObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("✓ Tốt! Bạn gặp người phụ trách," + gdjs.evtTools.string.newLine() + "bổ sung giấy tờ kịp thời." + gdjs.evtTools.string.newLine() + "Quyền lợi của mình phải tự giữ.");
}
}
{runtimeScene.getScene().getVariables().getFromIndex(2).add(10);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(2);
}
{runtimeScene.getScene().getVariables().getFromIndex(4).setNumber(1);
}
{for(var i = 0, len = gdjs.GameCode.GDNutAObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutAObjects1[i].SetLabelText("TIẾP TỤC", null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDNutBObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutBObjects1[i].SetLabelText("", null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDNutBObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutBObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber() >= 60);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("TinhHuong"), gdjs.GameCode.GDTinhHuongObjects1);
{for(var i = 0, len = gdjs.GameCode.GDTinhHuongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDTinhHuongObjects1[i].getBehavior("Text").setText("Xuất sắc! Bạn biết khi nào nghe AI," + gdjs.evtTools.string.newLine() + "khi nào phải tự quyết." + gdjs.evtTools.string.newLine() + "Điểm của bạn: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(2))) + "/60");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber() >= 30);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber() < 60);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("TinhHuong"), gdjs.GameCode.GDTinhHuongObjects1);
{for(var i = 0, len = gdjs.GameCode.GDTinhHuongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDTinhHuongObjects1[i].getBehavior("Text").setText("Khá! Bạn đã biết kiểm tra lại AI" + gdjs.evtTools.string.newLine() + "trong việc quan trọng." + gdjs.evtTools.string.newLine() + "Điểm của bạn: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(2))) + "/60");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber() >= 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber() < 30);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("TinhHuong"), gdjs.GameCode.GDTinhHuongObjects1);
{for(var i = 0, len = gdjs.GameCode.GDTinhHuongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDTinhHuongObjects1[i].getBehavior("Text").setText("Cần luyện thêm: đừng phó thác" + gdjs.evtTools.string.newLine() + "mọi việc cho AI." + gdjs.evtTools.string.newLine() + "Điểm của bạn: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(2))) + "/60");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber() < 0);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("TinhHuong"), gdjs.GameCode.GDTinhHuongObjects1);
{for(var i = 0, len = gdjs.GameCode.GDTinhHuongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDTinhHuongObjects1[i].getBehavior("Text").setText("Nguy hiểm! Phó thác hoàn toàn" + gdjs.evtTools.string.newLine() + "cho AI gây hậu quả thật." + gdjs.evtTools.string.newLine() + "Điểm của bạn: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(2))) + "/60");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 3);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("HauQua"), gdjs.GameCode.GDHauQuaObjects1);
{for(var i = 0, len = gdjs.GameCode.GDHauQuaObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("Câu chốt: “Phó thác hoàn toàn cho AI," + gdjs.evtTools.string.newLine() + "sai một lần thành hậu quả thật.”");
}
}
}

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(4).setNumber(0);
}
}

}


};

gdjs.GameCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.GameCode.GDPanelObjects1.length = 0;
gdjs.GameCode.GDPanelObjects2.length = 0;
gdjs.GameCode.GDTieuDeObjects1.length = 0;
gdjs.GameCode.GDTieuDeObjects2.length = 0;
gdjs.GameCode.GDPhuDeObjects1.length = 0;
gdjs.GameCode.GDPhuDeObjects2.length = 0;
gdjs.GameCode.GDTinhHuongObjects1.length = 0;
gdjs.GameCode.GDTinhHuongObjects2.length = 0;
gdjs.GameCode.GDHauQuaObjects1.length = 0;
gdjs.GameCode.GDHauQuaObjects2.length = 0;
gdjs.GameCode.GDDiemObjects1.length = 0;
gdjs.GameCode.GDDiemObjects2.length = 0;
gdjs.GameCode.GDDongHoObjects1.length = 0;
gdjs.GameCode.GDDongHoObjects2.length = 0;
gdjs.GameCode.GDVongObjects1.length = 0;
gdjs.GameCode.GDVongObjects2.length = 0;
gdjs.GameCode.GDGhiChuObjects1.length = 0;
gdjs.GameCode.GDGhiChuObjects2.length = 0;
gdjs.GameCode.GDNutAObjects1.length = 0;
gdjs.GameCode.GDNutAObjects2.length = 0;
gdjs.GameCode.GDNutBObjects1.length = 0;
gdjs.GameCode.GDNutBObjects2.length = 0;

gdjs.GameCode.eventsList0(runtimeScene);
gdjs.GameCode.GDPanelObjects1.length = 0;
gdjs.GameCode.GDPanelObjects2.length = 0;
gdjs.GameCode.GDTieuDeObjects1.length = 0;
gdjs.GameCode.GDTieuDeObjects2.length = 0;
gdjs.GameCode.GDPhuDeObjects1.length = 0;
gdjs.GameCode.GDPhuDeObjects2.length = 0;
gdjs.GameCode.GDTinhHuongObjects1.length = 0;
gdjs.GameCode.GDTinhHuongObjects2.length = 0;
gdjs.GameCode.GDHauQuaObjects1.length = 0;
gdjs.GameCode.GDHauQuaObjects2.length = 0;
gdjs.GameCode.GDDiemObjects1.length = 0;
gdjs.GameCode.GDDiemObjects2.length = 0;
gdjs.GameCode.GDDongHoObjects1.length = 0;
gdjs.GameCode.GDDongHoObjects2.length = 0;
gdjs.GameCode.GDVongObjects1.length = 0;
gdjs.GameCode.GDVongObjects2.length = 0;
gdjs.GameCode.GDGhiChuObjects1.length = 0;
gdjs.GameCode.GDGhiChuObjects2.length = 0;
gdjs.GameCode.GDNutAObjects1.length = 0;
gdjs.GameCode.GDNutAObjects2.length = 0;
gdjs.GameCode.GDNutBObjects1.length = 0;
gdjs.GameCode.GDNutBObjects2.length = 0;


return;

}

gdjs['GameCode'] = gdjs.GameCode;
