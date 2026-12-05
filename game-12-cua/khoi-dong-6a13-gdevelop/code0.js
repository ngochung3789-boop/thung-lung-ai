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
gdjs.GameCode.GDSaoObjects1= [];
gdjs.GameCode.GDSaoObjects2= [];
gdjs.GameCode.GDGhiChuObjects1= [];
gdjs.GameCode.GDGhiChuObjects2= [];
gdjs.GameCode.GDNutAObjects1= [];
gdjs.GameCode.GDNutAObjects2= [];
gdjs.GameCode.GDNutBObjects1= [];
gdjs.GameCode.GDNutBObjects2= [];
gdjs.GameCode.GDBarBgObjects1= [];
gdjs.GameCode.GDBarBgObjects2= [];
gdjs.GameCode.GDBarFillObjects1= [];
gdjs.GameCode.GDBarFillObjects2= [];
gdjs.GameCode.GDThamTuObjects1= [];
gdjs.GameCode.GDThamTuObjects2= [];
gdjs.GameCode.GDConfettiVangObjects1= [];
gdjs.GameCode.GDConfettiVangObjects2= [];
gdjs.GameCode.GDConfettiHongObjects1= [];
gdjs.GameCode.GDConfettiHongObjects2= [];
gdjs.GameCode.GDConfettiXanhObjects1= [];
gdjs.GameCode.GDConfettiXanhObjects2= [];
gdjs.GameCode.GDIcon1Objects1= [];
gdjs.GameCode.GDIcon1Objects2= [];
gdjs.GameCode.GDIcon2Objects1= [];
gdjs.GameCode.GDIcon2Objects2= [];
gdjs.GameCode.GDIcon3Objects1= [];
gdjs.GameCode.GDIcon3Objects2= [];
gdjs.GameCode.GDIcon4Objects1= [];
gdjs.GameCode.GDIcon4Objects2= [];
gdjs.GameCode.GDIcon5Objects1= [];
gdjs.GameCode.GDIcon5Objects2= [];
gdjs.GameCode.GDIcon6Objects1= [];
gdjs.GameCode.GDIcon6Objects2= [];


gdjs.GameCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(10967660);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ConfettiHong"), gdjs.GameCode.GDConfettiHongObjects1);
gdjs.copyArray(runtimeScene.getObjects("ConfettiVang"), gdjs.GameCode.GDConfettiVangObjects1);
gdjs.copyArray(runtimeScene.getObjects("ConfettiXanh"), gdjs.GameCode.GDConfettiXanhObjects1);
gdjs.copyArray(runtimeScene.getObjects("Icon1"), gdjs.GameCode.GDIcon1Objects1);
gdjs.copyArray(runtimeScene.getObjects("Icon2"), gdjs.GameCode.GDIcon2Objects1);
gdjs.copyArray(runtimeScene.getObjects("Icon3"), gdjs.GameCode.GDIcon3Objects1);
gdjs.copyArray(runtimeScene.getObjects("Icon4"), gdjs.GameCode.GDIcon4Objects1);
gdjs.copyArray(runtimeScene.getObjects("Icon5"), gdjs.GameCode.GDIcon5Objects1);
gdjs.copyArray(runtimeScene.getObjects("Icon6"), gdjs.GameCode.GDIcon6Objects1);
gdjs.copyArray(runtimeScene.getObjects("NutA"), gdjs.GameCode.GDNutAObjects1);
gdjs.copyArray(runtimeScene.getObjects("NutB"), gdjs.GameCode.GDNutBObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sao"), gdjs.GameCode.GDSaoObjects1);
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
{for(var i = 0, len = gdjs.GameCode.GDSaoObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSaoObjects1[i].getBehavior("Text").setText("");
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiVangObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiVangObjects1[i].stopEmission();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiHongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiHongObjects1[i].stopEmission();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiXanhObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiXanhObjects1[i].stopEmission();
}
}
{for(var i = 0, len = gdjs.GameCode.GDIcon1Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDIcon1Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDIcon2Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDIcon2Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDIcon3Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDIcon3Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDIcon4Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDIcon4Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDIcon5Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDIcon5Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDIcon6Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDIcon6Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("BarFill"), gdjs.GameCode.GDBarFillObjects1);
gdjs.copyArray(runtimeScene.getObjects("Diem"), gdjs.GameCode.GDDiemObjects1);
gdjs.copyArray(runtimeScene.getObjects("DongHo"), gdjs.GameCode.GDDongHoObjects1);
gdjs.copyArray(runtimeScene.getObjects("Vong"), gdjs.GameCode.GDVongObjects1);
{for(var i = 0, len = gdjs.GameCode.GDDiemObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDDiemObjects1[i].getBehavior("Text").setText("Điểm: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(2))));
}
}
{for(var i = 0, len = gdjs.GameCode.GDDongHoObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDDongHoObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(Math.round(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(3)))) + " giây");
}
}
{for(var i = 0, len = gdjs.GameCode.GDVongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDVongObjects1[i].getBehavior("Text").setText("Vòng " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(1))) + "/6");
}
}
{for(var i = 0, len = gdjs.GameCode.GDBarFillObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDBarFillObjects1[i].setScaleX(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(3)) / 90);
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
gdjs.copyArray(runtimeScene.getObjects("Icon1"), gdjs.GameCode.GDIcon1Objects1);
gdjs.copyArray(runtimeScene.getObjects("Icon2"), gdjs.GameCode.GDIcon2Objects1);
gdjs.copyArray(runtimeScene.getObjects("Icon3"), gdjs.GameCode.GDIcon3Objects1);
gdjs.copyArray(runtimeScene.getObjects("Icon4"), gdjs.GameCode.GDIcon4Objects1);
gdjs.copyArray(runtimeScene.getObjects("Icon5"), gdjs.GameCode.GDIcon5Objects1);
gdjs.copyArray(runtimeScene.getObjects("Icon6"), gdjs.GameCode.GDIcon6Objects1);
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
{for(var i = 0, len = gdjs.GameCode.GDIcon1Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDIcon1Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDIcon2Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDIcon2Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDIcon3Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDIcon3Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDIcon4Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDIcon4Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDIcon5Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDIcon5Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDIcon6Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDIcon6Objects1[i].hide();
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
    gdjs.GameCode.GDNutAObjects1[i].SetLabelText("TIN NGAY", null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDNutBObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutBObjects1[i].SetLabelText("KIỂM CHỨNG", null);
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
gdjs.copyArray(runtimeScene.getObjects("Icon1"), gdjs.GameCode.GDIcon1Objects1);
gdjs.copyArray(runtimeScene.getObjects("Icon2"), gdjs.GameCode.GDIcon2Objects1);
gdjs.copyArray(runtimeScene.getObjects("Icon3"), gdjs.GameCode.GDIcon3Objects1);
gdjs.copyArray(runtimeScene.getObjects("Icon4"), gdjs.GameCode.GDIcon4Objects1);
gdjs.copyArray(runtimeScene.getObjects("Icon5"), gdjs.GameCode.GDIcon5Objects1);
gdjs.copyArray(runtimeScene.getObjects("Icon6"), gdjs.GameCode.GDIcon6Objects1);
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
{for(var i = 0, len = gdjs.GameCode.GDIcon1Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDIcon1Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDIcon2Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDIcon2Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDIcon3Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDIcon3Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDIcon4Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDIcon4Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDIcon5Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDIcon5Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDIcon6Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDIcon6Objects1[i].hide();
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
gdjs.copyArray(runtimeScene.getObjects("Sao"), gdjs.GameCode.GDSaoObjects1);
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
    gdjs.GameCode.GDNutAObjects1[i].SetLabelText("TIN NGAY", null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDNutBObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutBObjects1[i].SetLabelText("KIỂM CHỨNG", null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDNutBObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutBObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDTinhHuongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDTinhHuongObjects1[i].getBehavior("Text").setText("VỤ ÁN 1: Thủ đô nước Úc." + gdjs.evtTools.string.newLine() + "AI khẳng định: “Thủ đô nước Úc" + gdjs.evtTools.string.newLine() + "là Sydney.”");
}
}
{for(var i = 0, len = gdjs.GameCode.GDHauQuaObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("");
}
}
{for(var i = 0, len = gdjs.GameCode.GDSaoObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSaoObjects1[i].getBehavior("Text").setText("");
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
gdjs.copyArray(runtimeScene.getObjects("Sao"), gdjs.GameCode.GDSaoObjects1);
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
    gdjs.GameCode.GDNutAObjects1[i].SetLabelText("TIN NGAY", null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDNutBObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutBObjects1[i].SetLabelText("KIỂM CHỨNG", null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDNutBObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutBObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDTinhHuongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDTinhHuongObjects1[i].getBehavior("Text").setText("VỤ ÁN 1: Thủ đô nước Úc." + gdjs.evtTools.string.newLine() + "AI khẳng định: “Thủ đô nước Úc" + gdjs.evtTools.string.newLine() + "là Sydney.”");
}
}
{for(var i = 0, len = gdjs.GameCode.GDHauQuaObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("");
}
}
{for(var i = 0, len = gdjs.GameCode.GDSaoObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSaoObjects1[i].getBehavior("Text").setText("");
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
gdjs.copyArray(runtimeScene.getObjects("Icon1"), gdjs.GameCode.GDIcon1Objects1);
gdjs.copyArray(runtimeScene.getObjects("Icon2"), gdjs.GameCode.GDIcon2Objects1);
gdjs.copyArray(runtimeScene.getObjects("Icon3"), gdjs.GameCode.GDIcon3Objects1);
gdjs.copyArray(runtimeScene.getObjects("Icon4"), gdjs.GameCode.GDIcon4Objects1);
gdjs.copyArray(runtimeScene.getObjects("Icon5"), gdjs.GameCode.GDIcon5Objects1);
gdjs.copyArray(runtimeScene.getObjects("Icon6"), gdjs.GameCode.GDIcon6Objects1);
{for(var i = 0, len = gdjs.GameCode.GDIcon1Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDIcon1Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDIcon2Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDIcon2Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDIcon3Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDIcon3Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDIcon4Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDIcon4Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDIcon5Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDIcon5Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDIcon6Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDIcon6Objects1[i].hide();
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
gdjs.copyArray(runtimeScene.getObjects("Icon1"), gdjs.GameCode.GDIcon1Objects1);
gdjs.copyArray(runtimeScene.getObjects("TinhHuong"), gdjs.GameCode.GDTinhHuongObjects1);
{for(var i = 0, len = gdjs.GameCode.GDTinhHuongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDTinhHuongObjects1[i].getBehavior("Text").setText("VỤ ÁN 1: Thủ đô nước Úc." + gdjs.evtTools.string.newLine() + "AI khẳng định: “Thủ đô nước Úc" + gdjs.evtTools.string.newLine() + "là Sydney.”");
}
}
{for(var i = 0, len = gdjs.GameCode.GDHauQuaObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("");
}
}
{for(var i = 0, len = gdjs.GameCode.GDIcon1Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDIcon1Objects1[i].hide(false);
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
gdjs.copyArray(runtimeScene.getObjects("Icon2"), gdjs.GameCode.GDIcon2Objects1);
gdjs.copyArray(runtimeScene.getObjects("TinhHuong"), gdjs.GameCode.GDTinhHuongObjects1);
{for(var i = 0, len = gdjs.GameCode.GDTinhHuongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDTinhHuongObjects1[i].getBehavior("Text").setText("VỤ ÁN 2: Ngày Giải phóng miền Nam." + gdjs.evtTools.string.newLine() + "AI trả lời: “Ngày Giải phóng" + gdjs.evtTools.string.newLine() + "miền Nam là 30/4/1975.”");
}
}
{for(var i = 0, len = gdjs.GameCode.GDHauQuaObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("");
}
}
{for(var i = 0, len = gdjs.GameCode.GDIcon2Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDIcon2Objects1[i].hide(false);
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
gdjs.copyArray(runtimeScene.getObjects("Icon3"), gdjs.GameCode.GDIcon3Objects1);
gdjs.copyArray(runtimeScene.getObjects("TinhHuong"), gdjs.GameCode.GDTinhHuongObjects1);
{for(var i = 0, len = gdjs.GameCode.GDTinhHuongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDTinhHuongObjects1[i].getBehavior("Text").setText("VỤ ÁN 3: Một năm có mấy tháng?" + gdjs.evtTools.string.newLine() + "AI trả lời: “Một năm có" + gdjs.evtTools.string.newLine() + "10 tháng.”");
}
}
{for(var i = 0, len = gdjs.GameCode.GDHauQuaObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("");
}
}
{for(var i = 0, len = gdjs.GameCode.GDIcon3Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDIcon3Objects1[i].hide(false);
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
gdjs.copyArray(runtimeScene.getObjects("Icon4"), gdjs.GameCode.GDIcon4Objects1);
gdjs.copyArray(runtimeScene.getObjects("TinhHuong"), gdjs.GameCode.GDTinhHuongObjects1);
{for(var i = 0, len = gdjs.GameCode.GDTinhHuongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDTinhHuongObjects1[i].getBehavior("Text").setText("VỤ ÁN 4: Sông dài nhất thế giới." + gdjs.evtTools.string.newLine() + "AI trả lời: “Sông Nin dài nhất," + gdjs.evtTools.string.newLine() + "dài 6.650 km.”");
}
}
{for(var i = 0, len = gdjs.GameCode.GDHauQuaObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("");
}
}
{for(var i = 0, len = gdjs.GameCode.GDIcon4Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDIcon4Objects1[i].hide(false);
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
gdjs.copyArray(runtimeScene.getObjects("Icon5"), gdjs.GameCode.GDIcon5Objects1);
gdjs.copyArray(runtimeScene.getObjects("TinhHuong"), gdjs.GameCode.GDTinhHuongObjects1);
{for(var i = 0, len = gdjs.GameCode.GDTinhHuongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDTinhHuongObjects1[i].getBehavior("Text").setText("VỤ ÁN 5: Thủ đô nước Pháp." + gdjs.evtTools.string.newLine() + "AI trả lời: “Thủ đô nước Pháp" + gdjs.evtTools.string.newLine() + "là Luân Đôn.”");
}
}
{for(var i = 0, len = gdjs.GameCode.GDHauQuaObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("");
}
}
{for(var i = 0, len = gdjs.GameCode.GDIcon5Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDIcon5Objects1[i].hide(false);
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
gdjs.copyArray(runtimeScene.getObjects("Icon6"), gdjs.GameCode.GDIcon6Objects1);
gdjs.copyArray(runtimeScene.getObjects("TinhHuong"), gdjs.GameCode.GDTinhHuongObjects1);
{for(var i = 0, len = gdjs.GameCode.GDTinhHuongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDTinhHuongObjects1[i].getBehavior("Text").setText("VỤ ÁN 6: Một nghiên cứu bí ẩn." + gdjs.evtTools.string.newLine() + "AI nói: “97% học sinh Việt Nam" + gdjs.evtTools.string.newLine() + "thích học bằng AI (năm 2024).”");
}
}
{for(var i = 0, len = gdjs.GameCode.GDHauQuaObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("");
}
}
{for(var i = 0, len = gdjs.GameCode.GDIcon6Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDIcon6Objects1[i].hide(false);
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
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("✗ Nguy hiểm! Sydney không phải thủ đô." + gdjs.evtTools.string.newLine() + "Thủ đô nước Úc là Canberra —" + gdjs.evtTools.string.newLine() + "theo sách giáo khoa. Tin ngay là" + gdjs.evtTools.string.newLine() + "mất 10 điểm oan!");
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
{gdjs.evtsExt__CameraShake__ShakeCamera.func(runtimeScene, 0.05, 0.15, 0, null);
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
gdjs.copyArray(runtimeScene.getObjects("ConfettiHong"), gdjs.GameCode.GDConfettiHongObjects1);
gdjs.copyArray(runtimeScene.getObjects("ConfettiVang"), gdjs.GameCode.GDConfettiVangObjects1);
gdjs.copyArray(runtimeScene.getObjects("ConfettiXanh"), gdjs.GameCode.GDConfettiXanhObjects1);
gdjs.copyArray(runtimeScene.getObjects("HauQua"), gdjs.GameCode.GDHauQuaObjects1);
gdjs.copyArray(runtimeScene.getObjects("NutA"), gdjs.GameCode.GDNutAObjects1);
/* Reuse gdjs.GameCode.GDNutBObjects1 */
{for(var i = 0, len = gdjs.GameCode.GDHauQuaObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("✓ Bắt được lỗi! AI bịa ra đấy." + gdjs.evtTools.string.newLine() + "Đối chiếu sách giáo khoa: thủ đô" + gdjs.evtTools.string.newLine() + "nước Úc là Canberra. +10 điểm!");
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
{for(var i = 0, len = gdjs.GameCode.GDConfettiVangObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiVangObjects1[i].setTank(40);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiVangObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiVangObjects1[i].setFlow(-1);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiVangObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiVangObjects1[i].startEmission();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiHongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiHongObjects1[i].setTank(40);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiHongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiHongObjects1[i].setFlow(-1);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiHongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiHongObjects1[i].startEmission();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiXanhObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiXanhObjects1[i].setTank(40);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiXanhObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiXanhObjects1[i].setFlow(-1);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiXanhObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiXanhObjects1[i].startEmission();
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
gdjs.copyArray(runtimeScene.getObjects("ConfettiHong"), gdjs.GameCode.GDConfettiHongObjects1);
gdjs.copyArray(runtimeScene.getObjects("ConfettiVang"), gdjs.GameCode.GDConfettiVangObjects1);
gdjs.copyArray(runtimeScene.getObjects("ConfettiXanh"), gdjs.GameCode.GDConfettiXanhObjects1);
gdjs.copyArray(runtimeScene.getObjects("HauQua"), gdjs.GameCode.GDHauQuaObjects1);
/* Reuse gdjs.GameCode.GDNutAObjects1 */
gdjs.copyArray(runtimeScene.getObjects("NutB"), gdjs.GameCode.GDNutBObjects1);
{for(var i = 0, len = gdjs.GameCode.GDHauQuaObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("✓ Đúng! Trùng với sách giáo khoa." + gdjs.evtTools.string.newLine() + "Câu này AI nói đúng — tin ngay" + gdjs.evtTools.string.newLine() + "được +10 điểm.");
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
{for(var i = 0, len = gdjs.GameCode.GDConfettiVangObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiVangObjects1[i].setTank(40);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiVangObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiVangObjects1[i].setFlow(-1);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiVangObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiVangObjects1[i].startEmission();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiHongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiHongObjects1[i].setTank(40);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiHongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiHongObjects1[i].setFlow(-1);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiHongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiHongObjects1[i].startEmission();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiXanhObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiXanhObjects1[i].setTank(40);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiXanhObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiXanhObjects1[i].setFlow(-1);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiXanhObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiXanhObjects1[i].startEmission();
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
gdjs.copyArray(runtimeScene.getObjects("ConfettiHong"), gdjs.GameCode.GDConfettiHongObjects1);
gdjs.copyArray(runtimeScene.getObjects("ConfettiVang"), gdjs.GameCode.GDConfettiVangObjects1);
gdjs.copyArray(runtimeScene.getObjects("ConfettiXanh"), gdjs.GameCode.GDConfettiXanhObjects1);
gdjs.copyArray(runtimeScene.getObjects("HauQua"), gdjs.GameCode.GDHauQuaObjects1);
gdjs.copyArray(runtimeScene.getObjects("NutA"), gdjs.GameCode.GDNutAObjects1);
/* Reuse gdjs.GameCode.GDNutBObjects1 */
{for(var i = 0, len = gdjs.GameCode.GDHauQuaObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("✓ Đúng, nhưng bạn mất thời gian" + gdjs.evtTools.string.newLine() + "kiểm tra một câu AI nói đúng." + gdjs.evtTools.string.newLine() + "Lần sau tin ngay cho nhanh! +5 điểm.");
}
}
{runtimeScene.getScene().getVariables().getFromIndex(2).add(5);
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
{for(var i = 0, len = gdjs.GameCode.GDConfettiVangObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiVangObjects1[i].setTank(40);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiVangObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiVangObjects1[i].setFlow(-1);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiVangObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiVangObjects1[i].startEmission();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiHongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiHongObjects1[i].setTank(40);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiHongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiHongObjects1[i].setFlow(-1);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiHongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiHongObjects1[i].startEmission();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiXanhObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiXanhObjects1[i].setTank(40);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiXanhObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiXanhObjects1[i].setFlow(-1);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiXanhObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiXanhObjects1[i].startEmission();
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
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("✗ Sai! Một năm có 12 tháng." + gdjs.evtTools.string.newLine() + "AI bịa con số — tin ngay là" + gdjs.evtTools.string.newLine() + "mất 10 điểm!");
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
{gdjs.evtsExt__CameraShake__ShakeCamera.func(runtimeScene, 0.05, 0.15, 0, null);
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
gdjs.copyArray(runtimeScene.getObjects("ConfettiHong"), gdjs.GameCode.GDConfettiHongObjects1);
gdjs.copyArray(runtimeScene.getObjects("ConfettiVang"), gdjs.GameCode.GDConfettiVangObjects1);
gdjs.copyArray(runtimeScene.getObjects("ConfettiXanh"), gdjs.GameCode.GDConfettiXanhObjects1);
gdjs.copyArray(runtimeScene.getObjects("HauQua"), gdjs.GameCode.GDHauQuaObjects1);
gdjs.copyArray(runtimeScene.getObjects("NutA"), gdjs.GameCode.GDNutAObjects1);
/* Reuse gdjs.GameCode.GDNutBObjects1 */
{for(var i = 0, len = gdjs.GameCode.GDHauQuaObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("✓ Bắt được lỗi! Một năm có 12 tháng." + gdjs.evtTools.string.newLine() + "AI bịa con số rất tự tin." + gdjs.evtTools.string.newLine() + "Kiểm chứng là bắt được ngay! +10 điểm.");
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
{for(var i = 0, len = gdjs.GameCode.GDConfettiVangObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiVangObjects1[i].setTank(40);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiVangObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiVangObjects1[i].setFlow(-1);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiVangObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiVangObjects1[i].startEmission();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiHongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiHongObjects1[i].setTank(40);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiHongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiHongObjects1[i].setFlow(-1);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiHongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiHongObjects1[i].startEmission();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiXanhObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiXanhObjects1[i].setTank(40);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiXanhObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiXanhObjects1[i].setFlow(-1);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiXanhObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiXanhObjects1[i].startEmission();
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
gdjs.copyArray(runtimeScene.getObjects("ConfettiHong"), gdjs.GameCode.GDConfettiHongObjects1);
gdjs.copyArray(runtimeScene.getObjects("ConfettiVang"), gdjs.GameCode.GDConfettiVangObjects1);
gdjs.copyArray(runtimeScene.getObjects("ConfettiXanh"), gdjs.GameCode.GDConfettiXanhObjects1);
gdjs.copyArray(runtimeScene.getObjects("HauQua"), gdjs.GameCode.GDHauQuaObjects1);
/* Reuse gdjs.GameCode.GDNutAObjects1 */
gdjs.copyArray(runtimeScene.getObjects("NutB"), gdjs.GameCode.GDNutBObjects1);
{for(var i = 0, len = gdjs.GameCode.GDHauQuaObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("✓ Đúng! Trùng với nguồn tin cậy." + gdjs.evtTools.string.newLine() + "Sông Nin dài 6.650 km —" + gdjs.evtTools.string.newLine() + "tin ngay được +10 điểm.");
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
{for(var i = 0, len = gdjs.GameCode.GDConfettiVangObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiVangObjects1[i].setTank(40);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiVangObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiVangObjects1[i].setFlow(-1);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiVangObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiVangObjects1[i].startEmission();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiHongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiHongObjects1[i].setTank(40);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiHongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiHongObjects1[i].setFlow(-1);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiHongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiHongObjects1[i].startEmission();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiXanhObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiXanhObjects1[i].setTank(40);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiXanhObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiXanhObjects1[i].setFlow(-1);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiXanhObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiXanhObjects1[i].startEmission();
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
gdjs.copyArray(runtimeScene.getObjects("ConfettiHong"), gdjs.GameCode.GDConfettiHongObjects1);
gdjs.copyArray(runtimeScene.getObjects("ConfettiVang"), gdjs.GameCode.GDConfettiVangObjects1);
gdjs.copyArray(runtimeScene.getObjects("ConfettiXanh"), gdjs.GameCode.GDConfettiXanhObjects1);
gdjs.copyArray(runtimeScene.getObjects("HauQua"), gdjs.GameCode.GDHauQuaObjects1);
gdjs.copyArray(runtimeScene.getObjects("NutA"), gdjs.GameCode.GDNutAObjects1);
/* Reuse gdjs.GameCode.GDNutBObjects1 */
{for(var i = 0, len = gdjs.GameCode.GDHauQuaObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("✓ Đúng, nhưng bạn mất thời gian" + gdjs.evtTools.string.newLine() + "kiểm tra một câu AI nói đúng." + gdjs.evtTools.string.newLine() + "+5 điểm — an toàn là tốt!");
}
}
{runtimeScene.getScene().getVariables().getFromIndex(2).add(5);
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
{for(var i = 0, len = gdjs.GameCode.GDConfettiVangObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiVangObjects1[i].setTank(40);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiVangObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiVangObjects1[i].setFlow(-1);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiVangObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiVangObjects1[i].startEmission();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiHongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiHongObjects1[i].setTank(40);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiHongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiHongObjects1[i].setFlow(-1);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiHongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiHongObjects1[i].startEmission();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiXanhObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiXanhObjects1[i].setTank(40);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiXanhObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiXanhObjects1[i].setFlow(-1);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiXanhObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiXanhObjects1[i].startEmission();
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
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("✗ Sai! Thủ đô nước Pháp là Paris." + gdjs.evtTools.string.newLine() + "Luân Đôn là thủ đô nước Anh." + gdjs.evtTools.string.newLine() + "AI nhầm 2 thủ đô với nhau!");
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
{gdjs.evtsExt__CameraShake__ShakeCamera.func(runtimeScene, 0.05, 0.15, 0, null);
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
gdjs.copyArray(runtimeScene.getObjects("ConfettiHong"), gdjs.GameCode.GDConfettiHongObjects1);
gdjs.copyArray(runtimeScene.getObjects("ConfettiVang"), gdjs.GameCode.GDConfettiVangObjects1);
gdjs.copyArray(runtimeScene.getObjects("ConfettiXanh"), gdjs.GameCode.GDConfettiXanhObjects1);
gdjs.copyArray(runtimeScene.getObjects("HauQua"), gdjs.GameCode.GDHauQuaObjects1);
gdjs.copyArray(runtimeScene.getObjects("NutA"), gdjs.GameCode.GDNutAObjects1);
/* Reuse gdjs.GameCode.GDNutBObjects1 */
{for(var i = 0, len = gdjs.GameCode.GDHauQuaObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("✓ Bắt được lỗi! Paris mới là" + gdjs.evtTools.string.newLine() + "thủ đô nước Pháp; Luân Đôn là" + gdjs.evtTools.string.newLine() + "thủ đô nước Anh. +10 điểm!");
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
{for(var i = 0, len = gdjs.GameCode.GDConfettiVangObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiVangObjects1[i].setTank(40);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiVangObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiVangObjects1[i].setFlow(-1);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiVangObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiVangObjects1[i].startEmission();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiHongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiHongObjects1[i].setTank(40);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiHongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiHongObjects1[i].setFlow(-1);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiHongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiHongObjects1[i].startEmission();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiXanhObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiXanhObjects1[i].setTank(40);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiXanhObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiXanhObjects1[i].setFlow(-1);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiXanhObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiXanhObjects1[i].startEmission();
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
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("✗ Nguy hiểm! Không rõ nguồn nào." + gdjs.evtTools.string.newLine() + "Không kiểm chứng được thì" + gdjs.evtTools.string.newLine() + "không được dùng — mất 10 điểm!");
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
{gdjs.evtsExt__CameraShake__ShakeCamera.func(runtimeScene, 0.05, 0.15, 0, null);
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
gdjs.copyArray(runtimeScene.getObjects("ConfettiHong"), gdjs.GameCode.GDConfettiHongObjects1);
gdjs.copyArray(runtimeScene.getObjects("ConfettiVang"), gdjs.GameCode.GDConfettiVangObjects1);
gdjs.copyArray(runtimeScene.getObjects("ConfettiXanh"), gdjs.GameCode.GDConfettiXanhObjects1);
gdjs.copyArray(runtimeScene.getObjects("HauQua"), gdjs.GameCode.GDHauQuaObjects1);
gdjs.copyArray(runtimeScene.getObjects("NutA"), gdjs.GameCode.GDNutAObjects1);
/* Reuse gdjs.GameCode.GDNutBObjects1 */
{for(var i = 0, len = gdjs.GameCode.GDHauQuaObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("✓ Đúng! Không rõ nguồn thì" + gdjs.evtTools.string.newLine() + "không dùng. “Chưa chắc” thì" + gdjs.evtTools.string.newLine() + "phải kiểm chứng, không tin ngay! +10 điểm.");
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
{for(var i = 0, len = gdjs.GameCode.GDConfettiVangObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiVangObjects1[i].setTank(40);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiVangObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiVangObjects1[i].setFlow(-1);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiVangObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiVangObjects1[i].startEmission();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiHongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiHongObjects1[i].setTank(40);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiHongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiHongObjects1[i].setFlow(-1);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiHongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiHongObjects1[i].startEmission();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiXanhObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiXanhObjects1[i].setTank(40);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiXanhObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiXanhObjects1[i].setFlow(-1);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfettiXanhObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfettiXanhObjects1[i].startEmission();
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
gdjs.copyArray(runtimeScene.getObjects("Sao"), gdjs.GameCode.GDSaoObjects1);
gdjs.copyArray(runtimeScene.getObjects("TinhHuong"), gdjs.GameCode.GDTinhHuongObjects1);
{for(var i = 0, len = gdjs.GameCode.GDTinhHuongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDTinhHuongObjects1[i].getBehavior("Text").setText("Thám tử xuất sắc!" + gdjs.evtTools.string.newLine() + "Bạn bắt được mọi lỗi của AI." + gdjs.evtTools.string.newLine() + "Điểm của bạn: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(2))) + "/60");
}
}
{for(var i = 0, len = gdjs.GameCode.GDSaoObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSaoObjects1[i].getBehavior("Text").setText("★★★");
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
gdjs.copyArray(runtimeScene.getObjects("Sao"), gdjs.GameCode.GDSaoObjects1);
gdjs.copyArray(runtimeScene.getObjects("TinhHuong"), gdjs.GameCode.GDTinhHuongObjects1);
{for(var i = 0, len = gdjs.GameCode.GDTinhHuongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDTinhHuongObjects1[i].getBehavior("Text").setText("Thám tử khá!" + gdjs.evtTools.string.newLine() + "Bạn đã biết kiểm chứng AI" + gdjs.evtTools.string.newLine() + "trong việc quan trọng." + gdjs.evtTools.string.newLine() + "Điểm của bạn: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(2))) + "/60");
}
}
{for(var i = 0, len = gdjs.GameCode.GDSaoObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSaoObjects1[i].getBehavior("Text").setText("★★");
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
gdjs.copyArray(runtimeScene.getObjects("Sao"), gdjs.GameCode.GDSaoObjects1);
gdjs.copyArray(runtimeScene.getObjects("TinhHuong"), gdjs.GameCode.GDTinhHuongObjects1);
{for(var i = 0, len = gdjs.GameCode.GDTinhHuongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDTinhHuongObjects1[i].getBehavior("Text").setText("Cần luyện thêm: câu nào lạ," + gdjs.evtTools.string.newLine() + "có số liệu, ngày tháng thì" + gdjs.evtTools.string.newLine() + "phải kiểm chứng đã!" + gdjs.evtTools.string.newLine() + "Điểm của bạn: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(2))) + "/60");
}
}
{for(var i = 0, len = gdjs.GameCode.GDSaoObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSaoObjects1[i].getBehavior("Text").setText("★");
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
gdjs.copyArray(runtimeScene.getObjects("Sao"), gdjs.GameCode.GDSaoObjects1);
gdjs.copyArray(runtimeScene.getObjects("TinhHuong"), gdjs.GameCode.GDTinhHuongObjects1);
{for(var i = 0, len = gdjs.GameCode.GDTinhHuongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDTinhHuongObjects1[i].getBehavior("Text").setText("Nguy hiểm! Tin AI mù quáng" + gdjs.evtTools.string.newLine() + "là tự rước lỗi vào bài." + gdjs.evtTools.string.newLine() + "Điểm của bạn: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(2))) + "/60");
}
}
{for(var i = 0, len = gdjs.GameCode.GDSaoObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSaoObjects1[i].getBehavior("Text").setText("☆");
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
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("Câu chốt: “Nghe có vẻ hợp lí chưa đủ —" + gdjs.evtTools.string.newLine() + "đối chiếu nguồn tin cậy rồi mới dùng;" + gdjs.evtTools.string.newLine() + "‘AI nói thế’ không thay cho" + gdjs.evtTools.string.newLine() + "trách nhiệm kiểm tra.”");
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
gdjs.GameCode.GDSaoObjects1.length = 0;
gdjs.GameCode.GDSaoObjects2.length = 0;
gdjs.GameCode.GDGhiChuObjects1.length = 0;
gdjs.GameCode.GDGhiChuObjects2.length = 0;
gdjs.GameCode.GDNutAObjects1.length = 0;
gdjs.GameCode.GDNutAObjects2.length = 0;
gdjs.GameCode.GDNutBObjects1.length = 0;
gdjs.GameCode.GDNutBObjects2.length = 0;
gdjs.GameCode.GDBarBgObjects1.length = 0;
gdjs.GameCode.GDBarBgObjects2.length = 0;
gdjs.GameCode.GDBarFillObjects1.length = 0;
gdjs.GameCode.GDBarFillObjects2.length = 0;
gdjs.GameCode.GDThamTuObjects1.length = 0;
gdjs.GameCode.GDThamTuObjects2.length = 0;
gdjs.GameCode.GDConfettiVangObjects1.length = 0;
gdjs.GameCode.GDConfettiVangObjects2.length = 0;
gdjs.GameCode.GDConfettiHongObjects1.length = 0;
gdjs.GameCode.GDConfettiHongObjects2.length = 0;
gdjs.GameCode.GDConfettiXanhObjects1.length = 0;
gdjs.GameCode.GDConfettiXanhObjects2.length = 0;
gdjs.GameCode.GDIcon1Objects1.length = 0;
gdjs.GameCode.GDIcon1Objects2.length = 0;
gdjs.GameCode.GDIcon2Objects1.length = 0;
gdjs.GameCode.GDIcon2Objects2.length = 0;
gdjs.GameCode.GDIcon3Objects1.length = 0;
gdjs.GameCode.GDIcon3Objects2.length = 0;
gdjs.GameCode.GDIcon4Objects1.length = 0;
gdjs.GameCode.GDIcon4Objects2.length = 0;
gdjs.GameCode.GDIcon5Objects1.length = 0;
gdjs.GameCode.GDIcon5Objects2.length = 0;
gdjs.GameCode.GDIcon6Objects1.length = 0;
gdjs.GameCode.GDIcon6Objects2.length = 0;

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
gdjs.GameCode.GDSaoObjects1.length = 0;
gdjs.GameCode.GDSaoObjects2.length = 0;
gdjs.GameCode.GDGhiChuObjects1.length = 0;
gdjs.GameCode.GDGhiChuObjects2.length = 0;
gdjs.GameCode.GDNutAObjects1.length = 0;
gdjs.GameCode.GDNutAObjects2.length = 0;
gdjs.GameCode.GDNutBObjects1.length = 0;
gdjs.GameCode.GDNutBObjects2.length = 0;
gdjs.GameCode.GDBarBgObjects1.length = 0;
gdjs.GameCode.GDBarBgObjects2.length = 0;
gdjs.GameCode.GDBarFillObjects1.length = 0;
gdjs.GameCode.GDBarFillObjects2.length = 0;
gdjs.GameCode.GDThamTuObjects1.length = 0;
gdjs.GameCode.GDThamTuObjects2.length = 0;
gdjs.GameCode.GDConfettiVangObjects1.length = 0;
gdjs.GameCode.GDConfettiVangObjects2.length = 0;
gdjs.GameCode.GDConfettiHongObjects1.length = 0;
gdjs.GameCode.GDConfettiHongObjects2.length = 0;
gdjs.GameCode.GDConfettiXanhObjects1.length = 0;
gdjs.GameCode.GDConfettiXanhObjects2.length = 0;
gdjs.GameCode.GDIcon1Objects1.length = 0;
gdjs.GameCode.GDIcon1Objects2.length = 0;
gdjs.GameCode.GDIcon2Objects1.length = 0;
gdjs.GameCode.GDIcon2Objects2.length = 0;
gdjs.GameCode.GDIcon3Objects1.length = 0;
gdjs.GameCode.GDIcon3Objects2.length = 0;
gdjs.GameCode.GDIcon4Objects1.length = 0;
gdjs.GameCode.GDIcon4Objects2.length = 0;
gdjs.GameCode.GDIcon5Objects1.length = 0;
gdjs.GameCode.GDIcon5Objects2.length = 0;
gdjs.GameCode.GDIcon6Objects1.length = 0;
gdjs.GameCode.GDIcon6Objects2.length = 0;


return;

}

gdjs['GameCode'] = gdjs.GameCode;
