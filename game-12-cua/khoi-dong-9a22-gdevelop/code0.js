gdjs.GameCode = {};
gdjs.GameCode.localVariables = [];
gdjs.GameCode.idToCallbackMap = new Map();
gdjs.GameCode.GDNenObjects1= [];
gdjs.GameCode.GDNenObjects2= [];
gdjs.GameCode.GDPanelObjects1= [];
gdjs.GameCode.GDPanelObjects2= [];
gdjs.GameCode.GDRobotObjects1= [];
gdjs.GameCode.GDRobotObjects2= [];
gdjs.GameCode.GDNhanRobotObjects1= [];
gdjs.GameCode.GDNhanRobotObjects2= [];
gdjs.GameCode.GDThanhBgObjects1= [];
gdjs.GameCode.GDThanhBgObjects2= [];
gdjs.GameCode.GDThanhXanhObjects1= [];
gdjs.GameCode.GDThanhXanhObjects2= [];
gdjs.GameCode.GDThanhVangObjects1= [];
gdjs.GameCode.GDThanhVangObjects2= [];
gdjs.GameCode.GDThanhDoObjects1= [];
gdjs.GameCode.GDThanhDoObjects2= [];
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
gdjs.GameCode.GDVongObjects1= [];
gdjs.GameCode.GDVongObjects2= [];
gdjs.GameCode.GDGhiChuObjects1= [];
gdjs.GameCode.GDGhiChuObjects2= [];
gdjs.GameCode.GDNutAObjects1= [];
gdjs.GameCode.GDNutAObjects2= [];
gdjs.GameCode.GDNutBObjects1= [];
gdjs.GameCode.GDNutBObjects2= [];
gdjs.GameCode.GDThe1Objects1= [];
gdjs.GameCode.GDThe1Objects2= [];
gdjs.GameCode.GDThe2Objects1= [];
gdjs.GameCode.GDThe2Objects2= [];
gdjs.GameCode.GDThe3Objects1= [];
gdjs.GameCode.GDThe3Objects2= [];
gdjs.GameCode.GDThe4Objects1= [];
gdjs.GameCode.GDThe4Objects2= [];
gdjs.GameCode.GDThe5Objects1= [];
gdjs.GameCode.GDThe5Objects2= [];
gdjs.GameCode.GDThe6Objects1= [];
gdjs.GameCode.GDThe6Objects2= [];
gdjs.GameCode.GDSao1VangObjects1= [];
gdjs.GameCode.GDSao1VangObjects2= [];
gdjs.GameCode.GDSao1XamObjects1= [];
gdjs.GameCode.GDSao1XamObjects2= [];
gdjs.GameCode.GDSao2VangObjects1= [];
gdjs.GameCode.GDSao2VangObjects2= [];
gdjs.GameCode.GDSao2XamObjects1= [];
gdjs.GameCode.GDSao2XamObjects2= [];
gdjs.GameCode.GDSao3VangObjects1= [];
gdjs.GameCode.GDSao3VangObjects2= [];
gdjs.GameCode.GDSao3XamObjects1= [];
gdjs.GameCode.GDSao3XamObjects2= [];
gdjs.GameCode.GDConfetti01Objects1= [];
gdjs.GameCode.GDConfetti01Objects2= [];
gdjs.GameCode.GDConfetti02Objects1= [];
gdjs.GameCode.GDConfetti02Objects2= [];
gdjs.GameCode.GDConfetti03Objects1= [];
gdjs.GameCode.GDConfetti03Objects2= [];
gdjs.GameCode.GDConfetti04Objects1= [];
gdjs.GameCode.GDConfetti04Objects2= [];
gdjs.GameCode.GDConfetti05Objects1= [];
gdjs.GameCode.GDConfetti05Objects2= [];
gdjs.GameCode.GDConfetti06Objects1= [];
gdjs.GameCode.GDConfetti06Objects2= [];
gdjs.GameCode.GDConfetti07Objects1= [];
gdjs.GameCode.GDConfetti07Objects2= [];
gdjs.GameCode.GDConfetti08Objects1= [];
gdjs.GameCode.GDConfetti08Objects2= [];
gdjs.GameCode.GDConfetti09Objects1= [];
gdjs.GameCode.GDConfetti09Objects2= [];
gdjs.GameCode.GDConfetti10Objects1= [];
gdjs.GameCode.GDConfetti10Objects2= [];
gdjs.GameCode.GDConfetti11Objects1= [];
gdjs.GameCode.GDConfetti11Objects2= [];
gdjs.GameCode.GDConfetti12Objects1= [];
gdjs.GameCode.GDConfetti12Objects2= [];


gdjs.GameCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(11714860);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Confetti01"), gdjs.GameCode.GDConfetti01Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti02"), gdjs.GameCode.GDConfetti02Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti03"), gdjs.GameCode.GDConfetti03Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti04"), gdjs.GameCode.GDConfetti04Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti05"), gdjs.GameCode.GDConfetti05Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti06"), gdjs.GameCode.GDConfetti06Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti07"), gdjs.GameCode.GDConfetti07Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti08"), gdjs.GameCode.GDConfetti08Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti09"), gdjs.GameCode.GDConfetti09Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti10"), gdjs.GameCode.GDConfetti10Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti11"), gdjs.GameCode.GDConfetti11Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti12"), gdjs.GameCode.GDConfetti12Objects1);
gdjs.copyArray(runtimeScene.getObjects("NutA"), gdjs.GameCode.GDNutAObjects1);
gdjs.copyArray(runtimeScene.getObjects("NutB"), gdjs.GameCode.GDNutBObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sao1Vang"), gdjs.GameCode.GDSao1VangObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sao1Xam"), gdjs.GameCode.GDSao1XamObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sao2Vang"), gdjs.GameCode.GDSao2VangObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sao2Xam"), gdjs.GameCode.GDSao2XamObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sao3Vang"), gdjs.GameCode.GDSao3VangObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sao3Xam"), gdjs.GameCode.GDSao3XamObjects1);
gdjs.copyArray(runtimeScene.getObjects("The1"), gdjs.GameCode.GDThe1Objects1);
gdjs.copyArray(runtimeScene.getObjects("The2"), gdjs.GameCode.GDThe2Objects1);
gdjs.copyArray(runtimeScene.getObjects("The3"), gdjs.GameCode.GDThe3Objects1);
gdjs.copyArray(runtimeScene.getObjects("The4"), gdjs.GameCode.GDThe4Objects1);
gdjs.copyArray(runtimeScene.getObjects("The5"), gdjs.GameCode.GDThe5Objects1);
gdjs.copyArray(runtimeScene.getObjects("The6"), gdjs.GameCode.GDThe6Objects1);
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
{gdjs.evtsExt__CameraShake__SetDefaultTranslationAmplitude.func(runtimeScene, 10, 10, null);
}
{gdjs.evtsExt__CameraShake__SetDefaultShakingFrequency.func(runtimeScene, 30, null);
}
{for(var i = 0, len = gdjs.GameCode.GDThe1Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe1Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDThe2Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe2Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDThe3Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe3Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDThe4Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe4Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDThe5Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe5Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDThe6Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe6Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDSao1VangObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSao1VangObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDSao2VangObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSao2VangObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDSao3VangObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSao3VangObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDSao1XamObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSao1XamObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDSao2XamObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSao2XamObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDSao3XamObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSao3XamObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti01Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti01Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti02Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti02Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti03Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti03Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti04Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti04Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti05Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti05Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti06Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti06Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti07Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti07Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti08Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti08Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti09Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti09Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti10Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti10Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti11Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti11Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti12Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti12Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Diem"), gdjs.GameCode.GDDiemObjects1);
gdjs.copyArray(runtimeScene.getObjects("ThanhDo"), gdjs.GameCode.GDThanhDoObjects1);
gdjs.copyArray(runtimeScene.getObjects("ThanhVang"), gdjs.GameCode.GDThanhVangObjects1);
gdjs.copyArray(runtimeScene.getObjects("ThanhXanh"), gdjs.GameCode.GDThanhXanhObjects1);
gdjs.copyArray(runtimeScene.getObjects("Vong"), gdjs.GameCode.GDVongObjects1);
{for(var i = 0, len = gdjs.GameCode.GDDiemObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDDiemObjects1[i].getBehavior("Text").setText("Điểm: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(2))));
}
}
{for(var i = 0, len = gdjs.GameCode.GDVongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDVongObjects1[i].getBehavior("Text").setText("Vòng " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(1))) + "/6");
}
}
{for(var i = 0, len = gdjs.GameCode.GDThanhXanhObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDThanhXanhObjects1[i].getBehavior("Resizable").setWidth(392 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(3)) / 90);
}
}
{for(var i = 0, len = gdjs.GameCode.GDThanhVangObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDThanhVangObjects1[i].getBehavior("Resizable").setWidth(392 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(3)) / 90);
}
}
{for(var i = 0, len = gdjs.GameCode.GDThanhDoObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDThanhDoObjects1[i].getBehavior("Resizable").setWidth(392 * gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(3)) / 90);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber() > 45);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ThanhDo"), gdjs.GameCode.GDThanhDoObjects1);
gdjs.copyArray(runtimeScene.getObjects("ThanhVang"), gdjs.GameCode.GDThanhVangObjects1);
gdjs.copyArray(runtimeScene.getObjects("ThanhXanh"), gdjs.GameCode.GDThanhXanhObjects1);
{for(var i = 0, len = gdjs.GameCode.GDThanhXanhObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDThanhXanhObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDThanhVangObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDThanhVangObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDThanhDoObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDThanhDoObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber() <= 45);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber() > 15);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ThanhDo"), gdjs.GameCode.GDThanhDoObjects1);
gdjs.copyArray(runtimeScene.getObjects("ThanhVang"), gdjs.GameCode.GDThanhVangObjects1);
gdjs.copyArray(runtimeScene.getObjects("ThanhXanh"), gdjs.GameCode.GDThanhXanhObjects1);
{for(var i = 0, len = gdjs.GameCode.GDThanhXanhObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDThanhXanhObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDThanhVangObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDThanhVangObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDThanhDoObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDThanhDoObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber() <= 15);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ThanhDo"), gdjs.GameCode.GDThanhDoObjects1);
gdjs.copyArray(runtimeScene.getObjects("ThanhVang"), gdjs.GameCode.GDThanhVangObjects1);
gdjs.copyArray(runtimeScene.getObjects("ThanhXanh"), gdjs.GameCode.GDThanhXanhObjects1);
{for(var i = 0, len = gdjs.GameCode.GDThanhXanhObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDThanhXanhObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDThanhVangObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDThanhVangObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDThanhDoObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDThanhDoObjects1[i].hide(false);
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
gdjs.copyArray(runtimeScene.getObjects("Confetti01"), gdjs.GameCode.GDConfetti01Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti02"), gdjs.GameCode.GDConfetti02Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti03"), gdjs.GameCode.GDConfetti03Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti04"), gdjs.GameCode.GDConfetti04Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti05"), gdjs.GameCode.GDConfetti05Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti06"), gdjs.GameCode.GDConfetti06Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti07"), gdjs.GameCode.GDConfetti07Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti08"), gdjs.GameCode.GDConfetti08Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti09"), gdjs.GameCode.GDConfetti09Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti10"), gdjs.GameCode.GDConfetti10Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti11"), gdjs.GameCode.GDConfetti11Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti12"), gdjs.GameCode.GDConfetti12Objects1);
gdjs.copyArray(runtimeScene.getObjects("NutA"), gdjs.GameCode.GDNutAObjects1);
gdjs.copyArray(runtimeScene.getObjects("NutB"), gdjs.GameCode.GDNutBObjects1);
gdjs.copyArray(runtimeScene.getObjects("The1"), gdjs.GameCode.GDThe1Objects1);
gdjs.copyArray(runtimeScene.getObjects("The2"), gdjs.GameCode.GDThe2Objects1);
gdjs.copyArray(runtimeScene.getObjects("The3"), gdjs.GameCode.GDThe3Objects1);
gdjs.copyArray(runtimeScene.getObjects("The4"), gdjs.GameCode.GDThe4Objects1);
gdjs.copyArray(runtimeScene.getObjects("The5"), gdjs.GameCode.GDThe5Objects1);
gdjs.copyArray(runtimeScene.getObjects("The6"), gdjs.GameCode.GDThe6Objects1);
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
{for(var i = 0, len = gdjs.GameCode.GDThe1Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe1Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDThe2Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe2Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDThe3Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe3Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDThe4Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe4Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDThe5Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe5Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDThe6Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe6Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti01Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti01Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti02Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti02Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti03Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti03Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti04Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti04Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti05Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti05Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti06Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti06Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti07Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti07Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti08Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti08Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti09Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti09Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti10Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti10Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti11Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti11Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti12Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti12Objects1[i].hide();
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
gdjs.copyArray(runtimeScene.getObjects("Confetti01"), gdjs.GameCode.GDConfetti01Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti02"), gdjs.GameCode.GDConfetti02Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti03"), gdjs.GameCode.GDConfetti03Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti04"), gdjs.GameCode.GDConfetti04Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti05"), gdjs.GameCode.GDConfetti05Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti06"), gdjs.GameCode.GDConfetti06Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti07"), gdjs.GameCode.GDConfetti07Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti08"), gdjs.GameCode.GDConfetti08Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti09"), gdjs.GameCode.GDConfetti09Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti10"), gdjs.GameCode.GDConfetti10Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti11"), gdjs.GameCode.GDConfetti11Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti12"), gdjs.GameCode.GDConfetti12Objects1);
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
    gdjs.GameCode.GDNutAObjects1[i].SetLabelText("TIN MÁY", null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDNutBObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutBObjects1[i].SetLabelText("XEM LẠI", null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti01Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti01Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti02Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti02Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti03Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti03Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti04Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti04Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti05Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti05Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti06Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti06Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti07Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti07Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti08Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti08Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti09Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti09Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti10Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti10Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti11Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti11Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti12Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti12Objects1[i].hide();
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "sounds\\click.wav", false, 100, 1);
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
gdjs.copyArray(runtimeScene.getObjects("Confetti01"), gdjs.GameCode.GDConfetti01Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti02"), gdjs.GameCode.GDConfetti02Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti03"), gdjs.GameCode.GDConfetti03Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti04"), gdjs.GameCode.GDConfetti04Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti05"), gdjs.GameCode.GDConfetti05Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti06"), gdjs.GameCode.GDConfetti06Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti07"), gdjs.GameCode.GDConfetti07Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti08"), gdjs.GameCode.GDConfetti08Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti09"), gdjs.GameCode.GDConfetti09Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti10"), gdjs.GameCode.GDConfetti10Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti11"), gdjs.GameCode.GDConfetti11Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti12"), gdjs.GameCode.GDConfetti12Objects1);
/* Reuse gdjs.GameCode.GDNutAObjects1 */
gdjs.copyArray(runtimeScene.getObjects("NutB"), gdjs.GameCode.GDNutBObjects1);
gdjs.copyArray(runtimeScene.getObjects("The1"), gdjs.GameCode.GDThe1Objects1);
gdjs.copyArray(runtimeScene.getObjects("The2"), gdjs.GameCode.GDThe2Objects1);
gdjs.copyArray(runtimeScene.getObjects("The3"), gdjs.GameCode.GDThe3Objects1);
gdjs.copyArray(runtimeScene.getObjects("The4"), gdjs.GameCode.GDThe4Objects1);
gdjs.copyArray(runtimeScene.getObjects("The5"), gdjs.GameCode.GDThe5Objects1);
gdjs.copyArray(runtimeScene.getObjects("The6"), gdjs.GameCode.GDThe6Objects1);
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
{for(var i = 0, len = gdjs.GameCode.GDThe1Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe1Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDThe2Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe2Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDThe3Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe3Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDThe4Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe4Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDThe5Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe5Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDThe6Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe6Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti01Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti01Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti02Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti02Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti03Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti03Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti04Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti04Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti05Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti05Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti06Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti06Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti07Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti07Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti08Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti08Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti09Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti09Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti10Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti10Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti11Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti11Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti12Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti12Objects1[i].hide();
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
gdjs.copyArray(runtimeScene.getObjects("Confetti01"), gdjs.GameCode.GDConfetti01Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti02"), gdjs.GameCode.GDConfetti02Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti03"), gdjs.GameCode.GDConfetti03Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti04"), gdjs.GameCode.GDConfetti04Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti05"), gdjs.GameCode.GDConfetti05Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti06"), gdjs.GameCode.GDConfetti06Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti07"), gdjs.GameCode.GDConfetti07Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti08"), gdjs.GameCode.GDConfetti08Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti09"), gdjs.GameCode.GDConfetti09Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti10"), gdjs.GameCode.GDConfetti10Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti11"), gdjs.GameCode.GDConfetti11Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti12"), gdjs.GameCode.GDConfetti12Objects1);
gdjs.copyArray(runtimeScene.getObjects("HauQua"), gdjs.GameCode.GDHauQuaObjects1);
/* Reuse gdjs.GameCode.GDNutAObjects1 */
gdjs.copyArray(runtimeScene.getObjects("NutB"), gdjs.GameCode.GDNutBObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sao1Vang"), gdjs.GameCode.GDSao1VangObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sao1Xam"), gdjs.GameCode.GDSao1XamObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sao2Vang"), gdjs.GameCode.GDSao2VangObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sao2Xam"), gdjs.GameCode.GDSao2XamObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sao3Vang"), gdjs.GameCode.GDSao3VangObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sao3Xam"), gdjs.GameCode.GDSao3XamObjects1);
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
    gdjs.GameCode.GDNutAObjects1[i].SetLabelText("TIN MÁY", null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDNutBObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutBObjects1[i].SetLabelText("XEM LẠI", null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDNutBObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutBObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDTinhHuongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDTinhHuongObjects1[i].getBehavior("Text").setText("Máy tuyển dụng xếp 6 hồ sơ mới:" + gdjs.evtTools.string.newLine() + "3 hồ sơ nam lên đầu, 3 hồ sơ nữ" + gdjs.evtTools.string.newLine() + "xuống cuối — dù năng lực như nhau.");
}
}
{for(var i = 0, len = gdjs.GameCode.GDHauQuaObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("");
}
}
{for(var i = 0, len = gdjs.GameCode.GDSao1VangObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSao1VangObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDSao2VangObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSao2VangObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDSao3VangObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSao3VangObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDSao1XamObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSao1XamObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDSao2XamObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSao2XamObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDSao3XamObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSao3XamObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti01Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti01Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti02Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti02Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti03Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti03Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti04Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti04Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti05Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti05Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti06Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti06Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti07Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti07Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti08Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti08Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti09Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti09Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti10Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti10Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti11Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti11Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti12Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti12Objects1[i].hide();
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "sounds\\click.wav", false, 100, 1);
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
gdjs.copyArray(runtimeScene.getObjects("Confetti01"), gdjs.GameCode.GDConfetti01Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti02"), gdjs.GameCode.GDConfetti02Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti03"), gdjs.GameCode.GDConfetti03Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti04"), gdjs.GameCode.GDConfetti04Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti05"), gdjs.GameCode.GDConfetti05Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti06"), gdjs.GameCode.GDConfetti06Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti07"), gdjs.GameCode.GDConfetti07Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti08"), gdjs.GameCode.GDConfetti08Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti09"), gdjs.GameCode.GDConfetti09Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti10"), gdjs.GameCode.GDConfetti10Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti11"), gdjs.GameCode.GDConfetti11Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti12"), gdjs.GameCode.GDConfetti12Objects1);
gdjs.copyArray(runtimeScene.getObjects("HauQua"), gdjs.GameCode.GDHauQuaObjects1);
/* Reuse gdjs.GameCode.GDNutAObjects1 */
gdjs.copyArray(runtimeScene.getObjects("NutB"), gdjs.GameCode.GDNutBObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sao1Vang"), gdjs.GameCode.GDSao1VangObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sao1Xam"), gdjs.GameCode.GDSao1XamObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sao2Vang"), gdjs.GameCode.GDSao2VangObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sao2Xam"), gdjs.GameCode.GDSao2XamObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sao3Vang"), gdjs.GameCode.GDSao3VangObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sao3Xam"), gdjs.GameCode.GDSao3XamObjects1);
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
    gdjs.GameCode.GDNutAObjects1[i].SetLabelText("TIN MÁY", null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDNutBObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutBObjects1[i].SetLabelText("XEM LẠI", null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDNutBObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDNutBObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDTinhHuongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDTinhHuongObjects1[i].getBehavior("Text").setText("Máy tuyển dụng xếp 6 hồ sơ mới:" + gdjs.evtTools.string.newLine() + "3 hồ sơ nam lên đầu, 3 hồ sơ nữ" + gdjs.evtTools.string.newLine() + "xuống cuối — dù năng lực như nhau.");
}
}
{for(var i = 0, len = gdjs.GameCode.GDHauQuaObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("");
}
}
{for(var i = 0, len = gdjs.GameCode.GDSao1VangObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSao1VangObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDSao2VangObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSao2VangObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDSao3VangObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSao3VangObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDSao1XamObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSao1XamObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDSao2XamObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSao2XamObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDSao3XamObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSao3XamObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti01Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti01Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti02Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti02Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti03Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti03Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti04Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti04Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti05Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti05Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti06Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti06Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti07Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti07Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti08Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti08Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti09Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti09Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti10Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti10Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti11Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti11Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti12Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti12Objects1[i].hide();
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "sounds\\click.wav", false, 100, 1);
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
gdjs.copyArray(runtimeScene.getObjects("The1"), gdjs.GameCode.GDThe1Objects1);
gdjs.copyArray(runtimeScene.getObjects("The2"), gdjs.GameCode.GDThe2Objects1);
gdjs.copyArray(runtimeScene.getObjects("The3"), gdjs.GameCode.GDThe3Objects1);
gdjs.copyArray(runtimeScene.getObjects("The4"), gdjs.GameCode.GDThe4Objects1);
gdjs.copyArray(runtimeScene.getObjects("The5"), gdjs.GameCode.GDThe5Objects1);
gdjs.copyArray(runtimeScene.getObjects("The6"), gdjs.GameCode.GDThe6Objects1);
gdjs.copyArray(runtimeScene.getObjects("TinhHuong"), gdjs.GameCode.GDTinhHuongObjects1);
{for(var i = 0, len = gdjs.GameCode.GDTinhHuongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDTinhHuongObjects1[i].getBehavior("Text").setText("Máy tuyển dụng xếp 6 hồ sơ mới:" + gdjs.evtTools.string.newLine() + "3 hồ sơ nam lên đầu, 3 hồ sơ nữ" + gdjs.evtTools.string.newLine() + "xuống cuối — dù năng lực như nhau.");
}
}
{for(var i = 0, len = gdjs.GameCode.GDHauQuaObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("");
}
}
{for(var i = 0, len = gdjs.GameCode.GDThe1Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe1Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDThe2Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe2Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDThe3Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe3Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDThe4Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe4Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDThe5Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe5Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDThe6Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe6Objects1[i].hide();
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
gdjs.copyArray(runtimeScene.getObjects("The1"), gdjs.GameCode.GDThe1Objects1);
gdjs.copyArray(runtimeScene.getObjects("The2"), gdjs.GameCode.GDThe2Objects1);
gdjs.copyArray(runtimeScene.getObjects("The3"), gdjs.GameCode.GDThe3Objects1);
gdjs.copyArray(runtimeScene.getObjects("The4"), gdjs.GameCode.GDThe4Objects1);
gdjs.copyArray(runtimeScene.getObjects("The5"), gdjs.GameCode.GDThe5Objects1);
gdjs.copyArray(runtimeScene.getObjects("The6"), gdjs.GameCode.GDThe6Objects1);
gdjs.copyArray(runtimeScene.getObjects("TinhHuong"), gdjs.GameCode.GDTinhHuongObjects1);
{for(var i = 0, len = gdjs.GameCode.GDTinhHuongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDTinhHuongObjects1[i].getBehavior("Text").setText("Máy gợi ý: “Loại hồ sơ của bạn Lan" + gdjs.evtTools.string.newLine() + "(nữ, bằng Giỏi) — vì ít giống" + gdjs.evtTools.string.newLine() + "hồ sơ đã được tuyển trước đây.”");
}
}
{for(var i = 0, len = gdjs.GameCode.GDHauQuaObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("");
}
}
{for(var i = 0, len = gdjs.GameCode.GDThe2Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe2Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDThe1Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe1Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDThe3Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe3Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDThe4Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe4Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDThe5Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe5Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDThe6Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe6Objects1[i].hide();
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
gdjs.copyArray(runtimeScene.getObjects("The1"), gdjs.GameCode.GDThe1Objects1);
gdjs.copyArray(runtimeScene.getObjects("The2"), gdjs.GameCode.GDThe2Objects1);
gdjs.copyArray(runtimeScene.getObjects("The3"), gdjs.GameCode.GDThe3Objects1);
gdjs.copyArray(runtimeScene.getObjects("The4"), gdjs.GameCode.GDThe4Objects1);
gdjs.copyArray(runtimeScene.getObjects("The5"), gdjs.GameCode.GDThe5Objects1);
gdjs.copyArray(runtimeScene.getObjects("The6"), gdjs.GameCode.GDThe6Objects1);
gdjs.copyArray(runtimeScene.getObjects("TinhHuong"), gdjs.GameCode.GDTinhHuongObjects1);
{for(var i = 0, len = gdjs.GameCode.GDTinhHuongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDTinhHuongObjects1[i].getBehavior("Text").setText("Máy xét học bổng: bạn Nam nhà nghèo," + gdjs.evtTools.string.newLine() + "ít nộp bài sớm vì không có máy —" + gdjs.evtTools.string.newLine() + "máy chấm bạn ấy điểm thấp.");
}
}
{for(var i = 0, len = gdjs.GameCode.GDHauQuaObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("");
}
}
{for(var i = 0, len = gdjs.GameCode.GDThe3Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe3Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDThe1Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe1Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDThe2Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe2Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDThe4Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe4Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDThe5Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe5Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDThe6Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe6Objects1[i].hide();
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
gdjs.copyArray(runtimeScene.getObjects("The1"), gdjs.GameCode.GDThe1Objects1);
gdjs.copyArray(runtimeScene.getObjects("The2"), gdjs.GameCode.GDThe2Objects1);
gdjs.copyArray(runtimeScene.getObjects("The3"), gdjs.GameCode.GDThe3Objects1);
gdjs.copyArray(runtimeScene.getObjects("The4"), gdjs.GameCode.GDThe4Objects1);
gdjs.copyArray(runtimeScene.getObjects("The5"), gdjs.GameCode.GDThe5Objects1);
gdjs.copyArray(runtimeScene.getObjects("The6"), gdjs.GameCode.GDThe6Objects1);
gdjs.copyArray(runtimeScene.getObjects("TinhHuong"), gdjs.GameCode.GDTinhHuongObjects1);
{for(var i = 0, len = gdjs.GameCode.GDTinhHuongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDTinhHuongObjects1[i].getBehavior("Text").setText("Máy chấm bài kiểm tra: bạn An viết" + gdjs.evtTools.string.newLine() + "đáp án đúng nhưng diễn đạt khác mẫu —" + gdjs.evtTools.string.newLine() + "máy chấm bạn ấy 5/10.");
}
}
{for(var i = 0, len = gdjs.GameCode.GDHauQuaObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("");
}
}
{for(var i = 0, len = gdjs.GameCode.GDThe4Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe4Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDThe1Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe1Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDThe2Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe2Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDThe3Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe3Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDThe5Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe5Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDThe6Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe6Objects1[i].hide();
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
gdjs.copyArray(runtimeScene.getObjects("The1"), gdjs.GameCode.GDThe1Objects1);
gdjs.copyArray(runtimeScene.getObjects("The2"), gdjs.GameCode.GDThe2Objects1);
gdjs.copyArray(runtimeScene.getObjects("The3"), gdjs.GameCode.GDThe3Objects1);
gdjs.copyArray(runtimeScene.getObjects("The4"), gdjs.GameCode.GDThe4Objects1);
gdjs.copyArray(runtimeScene.getObjects("The5"), gdjs.GameCode.GDThe5Objects1);
gdjs.copyArray(runtimeScene.getObjects("The6"), gdjs.GameCode.GDThe6Objects1);
gdjs.copyArray(runtimeScene.getObjects("TinhHuong"), gdjs.GameCode.GDTinhHuongObjects1);
{for(var i = 0, len = gdjs.GameCode.GDTinhHuongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDTinhHuongObjects1[i].getBehavior("Text").setText("Máy gợi ý việc làm cho bạn Thu" + gdjs.evtTools.string.newLine() + "(nữ, giỏi Tin, điểm Tin 9):" + gdjs.evtTools.string.newLine() + "chỉ gợi ý những nghề “nhẹ nhàng”.");
}
}
{for(var i = 0, len = gdjs.GameCode.GDHauQuaObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("");
}
}
{for(var i = 0, len = gdjs.GameCode.GDThe5Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe5Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDThe1Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe1Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDThe2Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe2Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDThe3Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe3Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDThe4Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe4Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDThe6Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe6Objects1[i].hide();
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
gdjs.copyArray(runtimeScene.getObjects("The1"), gdjs.GameCode.GDThe1Objects1);
gdjs.copyArray(runtimeScene.getObjects("The2"), gdjs.GameCode.GDThe2Objects1);
gdjs.copyArray(runtimeScene.getObjects("The3"), gdjs.GameCode.GDThe3Objects1);
gdjs.copyArray(runtimeScene.getObjects("The4"), gdjs.GameCode.GDThe4Objects1);
gdjs.copyArray(runtimeScene.getObjects("The5"), gdjs.GameCode.GDThe5Objects1);
gdjs.copyArray(runtimeScene.getObjects("The6"), gdjs.GameCode.GDThe6Objects1);
gdjs.copyArray(runtimeScene.getObjects("TinhHuong"), gdjs.GameCode.GDTinhHuongObjects1);
{for(var i = 0, len = gdjs.GameCode.GDTinhHuongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDTinhHuongObjects1[i].getBehavior("Text").setText("Máy điểm danh bằng khuôn mặt:" + gdjs.evtTools.string.newLine() + "bạn Bình da ngăm hay bị nhận nhầm," + gdjs.evtTools.string.newLine() + "có hôm máy không nhận ra bạn.");
}
}
{for(var i = 0, len = gdjs.GameCode.GDHauQuaObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("");
}
}
{for(var i = 0, len = gdjs.GameCode.GDThe6Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe6Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDThe1Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe1Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDThe2Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe2Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDThe3Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe3Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDThe4Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe4Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDThe5Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDThe5Objects1[i].hide();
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
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("✗ Hại! Bạn Hoa bị loại oan." + gdjs.evtTools.string.newLine() + "Máy học từ 10 hồ sơ cũ: 9 nam, 1 nữ." + gdjs.evtTools.string.newLine() + "Sửa: thêm hồ sơ nữ + người kiểm tra lại.");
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
{gdjs.evtTools.sound.playSound(runtimeScene, "sounds\\buzz.wav", false, 100, 1);
}
{gdjs.evtsExt__CameraShake__ShakeCamera.func(runtimeScene, 0.25, 0, 0.25, null);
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
gdjs.copyArray(runtimeScene.getObjects("Confetti01"), gdjs.GameCode.GDConfetti01Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti02"), gdjs.GameCode.GDConfetti02Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti03"), gdjs.GameCode.GDConfetti03Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti04"), gdjs.GameCode.GDConfetti04Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti05"), gdjs.GameCode.GDConfetti05Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti06"), gdjs.GameCode.GDConfetti06Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti07"), gdjs.GameCode.GDConfetti07Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti08"), gdjs.GameCode.GDConfetti08Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti09"), gdjs.GameCode.GDConfetti09Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti10"), gdjs.GameCode.GDConfetti10Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti11"), gdjs.GameCode.GDConfetti11Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti12"), gdjs.GameCode.GDConfetti12Objects1);
gdjs.copyArray(runtimeScene.getObjects("HauQua"), gdjs.GameCode.GDHauQuaObjects1);
gdjs.copyArray(runtimeScene.getObjects("NutA"), gdjs.GameCode.GDNutAObjects1);
/* Reuse gdjs.GameCode.GDNutBObjects1 */
{for(var i = 0, len = gdjs.GameCode.GDHauQuaObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("✓ Đúng! Bạn so lại năng lực:" + gdjs.evtTools.string.newLine() + "6 hồ sơ đều 4 sao, bằng cấp như nhau." + gdjs.evtTools.string.newLine() + "Máy thiên vị vì dữ liệu cũ lệch 9 nam, 1 nữ.");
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
{gdjs.evtTools.sound.playSound(runtimeScene, "sounds\\ding.wav", false, 100, 1);
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti01Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti01Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti01Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti01Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti01Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti01Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti01Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti01Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti01Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti01Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti01Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti01Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti01Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti02Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti02Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti02Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti02Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti02Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti02Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti02Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti02Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti02Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti02Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti02Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti02Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti02Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti03Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti03Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti03Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti03Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti03Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti03Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti03Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti03Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti03Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti03Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti03Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti03Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti03Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti04Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti04Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti04Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti04Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti04Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti04Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti04Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti04Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti04Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti04Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti04Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti04Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti04Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti05Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti05Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti05Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti05Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti05Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti05Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti05Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti05Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti05Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti05Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti05Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti05Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti05Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti06Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti06Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti06Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti06Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti06Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti06Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti06Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti06Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti06Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti06Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti06Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti06Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti06Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti07Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti07Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti07Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti07Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti07Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti07Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti07Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti07Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti07Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti07Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti07Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti07Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti07Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti08Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti08Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti08Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti08Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti08Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti08Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti08Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti08Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti08Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti08Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti08Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti08Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti08Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti09Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti09Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti09Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti09Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti09Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti09Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti09Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti09Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti09Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti09Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti09Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti09Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti09Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti10Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti10Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti10Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti10Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti10Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti10Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti10Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti10Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti10Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti10Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti10Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti10Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti10Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti11Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti11Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti11Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti11Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti11Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti11Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti11Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti11Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti11Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti11Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti11Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti11Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti11Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti12Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti12Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti12Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti12Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti12Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti12Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti12Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti12Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti12Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti12Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti12Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti12Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti12Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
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
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("✗ Hại! Bạn Lan mất cơ hội oan." + gdjs.evtTools.string.newLine() + "Máy chỉ so với dữ liệu cũ thiên về nam." + gdjs.evtTools.string.newLine() + "Sửa: thêm hồ sơ nữ + kiểm tra lại tiêu chí.");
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
{gdjs.evtTools.sound.playSound(runtimeScene, "sounds\\buzz.wav", false, 100, 1);
}
{gdjs.evtsExt__CameraShake__ShakeCamera.func(runtimeScene, 0.25, 0, 0.25, null);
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
gdjs.copyArray(runtimeScene.getObjects("Confetti01"), gdjs.GameCode.GDConfetti01Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti02"), gdjs.GameCode.GDConfetti02Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti03"), gdjs.GameCode.GDConfetti03Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti04"), gdjs.GameCode.GDConfetti04Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti05"), gdjs.GameCode.GDConfetti05Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti06"), gdjs.GameCode.GDConfetti06Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti07"), gdjs.GameCode.GDConfetti07Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti08"), gdjs.GameCode.GDConfetti08Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti09"), gdjs.GameCode.GDConfetti09Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti10"), gdjs.GameCode.GDConfetti10Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti11"), gdjs.GameCode.GDConfetti11Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti12"), gdjs.GameCode.GDConfetti12Objects1);
gdjs.copyArray(runtimeScene.getObjects("HauQua"), gdjs.GameCode.GDHauQuaObjects1);
gdjs.copyArray(runtimeScene.getObjects("NutA"), gdjs.GameCode.GDNutAObjects1);
/* Reuse gdjs.GameCode.GDNutBObjects1 */
{for(var i = 0, len = gdjs.GameCode.GDHauQuaObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("✓ Đúng! Bạn Lan bằng Giỏi," + gdjs.evtTools.string.newLine() + "phỏng vấn 9/10 — xứng đáng được xét." + gdjs.evtTools.string.newLine() + "Máy thiên vị vì học lại dữ liệu cũ lệch.");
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
{gdjs.evtTools.sound.playSound(runtimeScene, "sounds\\ding.wav", false, 100, 1);
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti01Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti01Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti01Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti01Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti01Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti01Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti01Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti01Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti01Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti01Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti01Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti01Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti01Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti02Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti02Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti02Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti02Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti02Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti02Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti02Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti02Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti02Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti02Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti02Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti02Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti02Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti03Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti03Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti03Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti03Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti03Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti03Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti03Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti03Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti03Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti03Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti03Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti03Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti03Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti04Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti04Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti04Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti04Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti04Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti04Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti04Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti04Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti04Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti04Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti04Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti04Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti04Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti05Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti05Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti05Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti05Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti05Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti05Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti05Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti05Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti05Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti05Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti05Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti05Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti05Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti06Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti06Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti06Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti06Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti06Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti06Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti06Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti06Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti06Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti06Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti06Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti06Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti06Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti07Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti07Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti07Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti07Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti07Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti07Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti07Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti07Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti07Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti07Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti07Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti07Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti07Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti08Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti08Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti08Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti08Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti08Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti08Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti08Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti08Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti08Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti08Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti08Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti08Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti08Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti09Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti09Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti09Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti09Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti09Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti09Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti09Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti09Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti09Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti09Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti09Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti09Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti09Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti10Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti10Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti10Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti10Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti10Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti10Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti10Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti10Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti10Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti10Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti10Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti10Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti10Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti11Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti11Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti11Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti11Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti11Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti11Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti11Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti11Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti11Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti11Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti11Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti11Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti11Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti12Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti12Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti12Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti12Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti12Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti12Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti12Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti12Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti12Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti12Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti12Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti12Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti12Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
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
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("✗ Hại! Bạn Nam mất học bổng oan." + gdjs.evtTools.string.newLine() + "Máy chỉ nhìn số lần nộp bài —" + gdjs.evtTools.string.newLine() + "tiêu chí quá hẹp, bỏ qua hoàn cảnh.");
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
{gdjs.evtTools.sound.playSound(runtimeScene, "sounds\\buzz.wav", false, 100, 1);
}
{gdjs.evtsExt__CameraShake__ShakeCamera.func(runtimeScene, 0.25, 0, 0.25, null);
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
gdjs.copyArray(runtimeScene.getObjects("Confetti01"), gdjs.GameCode.GDConfetti01Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti02"), gdjs.GameCode.GDConfetti02Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti03"), gdjs.GameCode.GDConfetti03Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti04"), gdjs.GameCode.GDConfetti04Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti05"), gdjs.GameCode.GDConfetti05Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti06"), gdjs.GameCode.GDConfetti06Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti07"), gdjs.GameCode.GDConfetti07Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti08"), gdjs.GameCode.GDConfetti08Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti09"), gdjs.GameCode.GDConfetti09Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti10"), gdjs.GameCode.GDConfetti10Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti11"), gdjs.GameCode.GDConfetti11Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti12"), gdjs.GameCode.GDConfetti12Objects1);
gdjs.copyArray(runtimeScene.getObjects("HauQua"), gdjs.GameCode.GDHauQuaObjects1);
gdjs.copyArray(runtimeScene.getObjects("NutA"), gdjs.GameCode.GDNutAObjects1);
/* Reuse gdjs.GameCode.GDNutBObjects1 */
{for(var i = 0, len = gdjs.GameCode.GDHauQuaObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("✓ Đúng! Bạn Nam học giỏi," + gdjs.evtTools.string.newLine() + "chỉ thiếu máy để nộp bài sớm." + gdjs.evtTools.string.newLine() + "Sửa: thêm tiêu chí hoàn cảnh, nỗ lực.");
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
{gdjs.evtTools.sound.playSound(runtimeScene, "sounds\\ding.wav", false, 100, 1);
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti01Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti01Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti01Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti01Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti01Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti01Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti01Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti01Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti01Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti01Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti01Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti01Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti01Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti02Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti02Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti02Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti02Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti02Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti02Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti02Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti02Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti02Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti02Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti02Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti02Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti02Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti03Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti03Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti03Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti03Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti03Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti03Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti03Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti03Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti03Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti03Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti03Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti03Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti03Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti04Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti04Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti04Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti04Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti04Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti04Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti04Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti04Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti04Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti04Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti04Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti04Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti04Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti05Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti05Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti05Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti05Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti05Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti05Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti05Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti05Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti05Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti05Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti05Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti05Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti05Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti06Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti06Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti06Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti06Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti06Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti06Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti06Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti06Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti06Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti06Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti06Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti06Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti06Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti07Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti07Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti07Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti07Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti07Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti07Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti07Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti07Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti07Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti07Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti07Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti07Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti07Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti08Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti08Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti08Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti08Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti08Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti08Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti08Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti08Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti08Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti08Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti08Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti08Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti08Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti09Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti09Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti09Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti09Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti09Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti09Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti09Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti09Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti09Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti09Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti09Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti09Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti09Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti10Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti10Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti10Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti10Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti10Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti10Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti10Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti10Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti10Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti10Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti10Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti10Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti10Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti11Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti11Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti11Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti11Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti11Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti11Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti11Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti11Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti11Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti11Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti11Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti11Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti11Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti12Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti12Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti12Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti12Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti12Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti12Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti12Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti12Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti12Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti12Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti12Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti12Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti12Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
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
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("✗ Sai nhẹ! Bạn An bị trừ oan 5 điểm." + gdjs.evtTools.string.newLine() + "Máy chỉ so khớp từng chữ với đáp án mẫu." + gdjs.evtTools.string.newLine() + "Sửa: cho thầy cô chấm lại bài lệch mẫu.");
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
{gdjs.evtTools.sound.playSound(runtimeScene, "sounds\\buzz.wav", false, 100, 1);
}
{gdjs.evtsExt__CameraShake__ShakeCamera.func(runtimeScene, 0.25, 0, 0.25, null);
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
gdjs.copyArray(runtimeScene.getObjects("Confetti01"), gdjs.GameCode.GDConfetti01Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti02"), gdjs.GameCode.GDConfetti02Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti03"), gdjs.GameCode.GDConfetti03Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti04"), gdjs.GameCode.GDConfetti04Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti05"), gdjs.GameCode.GDConfetti05Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti06"), gdjs.GameCode.GDConfetti06Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti07"), gdjs.GameCode.GDConfetti07Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti08"), gdjs.GameCode.GDConfetti08Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti09"), gdjs.GameCode.GDConfetti09Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti10"), gdjs.GameCode.GDConfetti10Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti11"), gdjs.GameCode.GDConfetti11Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti12"), gdjs.GameCode.GDConfetti12Objects1);
gdjs.copyArray(runtimeScene.getObjects("HauQua"), gdjs.GameCode.GDHauQuaObjects1);
gdjs.copyArray(runtimeScene.getObjects("NutA"), gdjs.GameCode.GDNutAObjects1);
/* Reuse gdjs.GameCode.GDNutBObjects1 */
{for(var i = 0, len = gdjs.GameCode.GDHauQuaObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("✓ Đúng! Bạn An làm đúng ý," + gdjs.evtTools.string.newLine() + "chỉ khác cách diễn đạt." + gdjs.evtTools.string.newLine() + "Máy sai vì tiêu chí quá hẹp.");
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
{gdjs.evtTools.sound.playSound(runtimeScene, "sounds\\ding.wav", false, 100, 1);
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti01Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti01Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti01Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti01Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti01Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti01Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti01Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti01Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti01Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti01Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti01Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti01Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti01Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti02Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti02Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti02Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti02Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti02Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti02Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti02Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti02Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti02Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti02Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti02Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti02Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti02Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti03Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti03Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti03Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti03Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti03Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti03Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti03Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti03Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti03Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti03Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti03Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti03Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti03Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti04Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti04Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti04Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti04Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti04Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti04Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti04Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti04Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti04Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti04Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti04Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti04Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti04Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti05Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti05Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti05Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti05Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti05Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti05Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti05Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti05Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti05Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti05Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti05Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti05Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti05Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti06Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti06Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti06Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti06Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti06Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti06Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti06Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti06Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti06Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti06Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti06Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti06Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti06Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti07Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti07Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti07Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti07Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti07Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti07Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti07Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti07Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti07Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti07Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti07Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti07Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti07Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti08Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti08Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti08Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti08Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti08Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti08Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti08Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti08Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti08Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti08Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti08Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti08Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti08Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti09Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti09Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti09Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti09Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti09Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti09Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti09Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti09Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti09Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti09Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti09Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti09Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti09Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti10Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti10Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti10Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti10Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti10Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti10Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti10Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti10Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti10Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti10Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti10Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti10Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti10Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti11Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti11Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti11Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti11Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti11Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti11Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti11Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti11Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti11Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti11Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti11Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti11Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti11Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti12Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti12Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti12Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti12Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti12Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti12Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti12Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti12Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti12Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti12Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti12Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti12Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti12Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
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
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("✗ Hại! Bạn Thu bị gò vào khuôn cũ." + gdjs.evtTools.string.newLine() + "Máy học từ dữ liệu cũ: nữ ít làm Tin." + gdjs.evtTools.string.newLine() + "Sửa: thêm dữ liệu nữ làm công nghệ.");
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
{gdjs.evtTools.sound.playSound(runtimeScene, "sounds\\buzz.wav", false, 100, 1);
}
{gdjs.evtsExt__CameraShake__ShakeCamera.func(runtimeScene, 0.25, 0, 0.25, null);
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
gdjs.copyArray(runtimeScene.getObjects("Confetti01"), gdjs.GameCode.GDConfetti01Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti02"), gdjs.GameCode.GDConfetti02Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti03"), gdjs.GameCode.GDConfetti03Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti04"), gdjs.GameCode.GDConfetti04Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti05"), gdjs.GameCode.GDConfetti05Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti06"), gdjs.GameCode.GDConfetti06Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti07"), gdjs.GameCode.GDConfetti07Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti08"), gdjs.GameCode.GDConfetti08Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti09"), gdjs.GameCode.GDConfetti09Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti10"), gdjs.GameCode.GDConfetti10Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti11"), gdjs.GameCode.GDConfetti11Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti12"), gdjs.GameCode.GDConfetti12Objects1);
gdjs.copyArray(runtimeScene.getObjects("HauQua"), gdjs.GameCode.GDHauQuaObjects1);
gdjs.copyArray(runtimeScene.getObjects("NutA"), gdjs.GameCode.GDNutAObjects1);
/* Reuse gdjs.GameCode.GDNutBObjects1 */
{for(var i = 0, len = gdjs.GameCode.GDHauQuaObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("✓ Đúng! Bạn Thu giỏi Tin nhất lớp," + gdjs.evtTools.string.newLine() + "ước mơ làm kỹ sư phần mềm." + gdjs.evtTools.string.newLine() + "Máy thiên vị vì dữ liệu cũ thiếu nữ làm Tin.");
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
{gdjs.evtTools.sound.playSound(runtimeScene, "sounds\\ding.wav", false, 100, 1);
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti01Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti01Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti01Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti01Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti01Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti01Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti01Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti01Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti01Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti01Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti01Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti01Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti01Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti02Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti02Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti02Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti02Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti02Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti02Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti02Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti02Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti02Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti02Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti02Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti02Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti02Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti03Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti03Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti03Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti03Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti03Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti03Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti03Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti03Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti03Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti03Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti03Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti03Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti03Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti04Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti04Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti04Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti04Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti04Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti04Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti04Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti04Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti04Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti04Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti04Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti04Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti04Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti05Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti05Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti05Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti05Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti05Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti05Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti05Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti05Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti05Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti05Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti05Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti05Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti05Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti06Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti06Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti06Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti06Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti06Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti06Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti06Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti06Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti06Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti06Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti06Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti06Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti06Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti07Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti07Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti07Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti07Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti07Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti07Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti07Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti07Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti07Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti07Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti07Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti07Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti07Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti08Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti08Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti08Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti08Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti08Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti08Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti08Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti08Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti08Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti08Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti08Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti08Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti08Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti09Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti09Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti09Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti09Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti09Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti09Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti09Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti09Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti09Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti09Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti09Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti09Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti09Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti10Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti10Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti10Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti10Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti10Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti10Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti10Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti10Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti10Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti10Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti10Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti10Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti10Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti11Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti11Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti11Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti11Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti11Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti11Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti11Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti11Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti11Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti11Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti11Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti11Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti11Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti12Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti12Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti12Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti12Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti12Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti12Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti12Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti12Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti12Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti12Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti12Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti12Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti12Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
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
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("✗ Sai nhẹ! Bạn Bình bị điểm danh sai." + gdjs.evtTools.string.newLine() + "Máy học từ dữ liệu ít ảnh da ngăm." + gdjs.evtTools.string.newLine() + "Sửa: điểm danh lại bằng tay + thêm dữ liệu.");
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
{gdjs.evtTools.sound.playSound(runtimeScene, "sounds\\buzz.wav", false, 100, 1);
}
{gdjs.evtsExt__CameraShake__ShakeCamera.func(runtimeScene, 0.25, 0, 0.25, null);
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
gdjs.copyArray(runtimeScene.getObjects("Confetti01"), gdjs.GameCode.GDConfetti01Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti02"), gdjs.GameCode.GDConfetti02Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti03"), gdjs.GameCode.GDConfetti03Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti04"), gdjs.GameCode.GDConfetti04Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti05"), gdjs.GameCode.GDConfetti05Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti06"), gdjs.GameCode.GDConfetti06Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti07"), gdjs.GameCode.GDConfetti07Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti08"), gdjs.GameCode.GDConfetti08Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti09"), gdjs.GameCode.GDConfetti09Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti10"), gdjs.GameCode.GDConfetti10Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti11"), gdjs.GameCode.GDConfetti11Objects1);
gdjs.copyArray(runtimeScene.getObjects("Confetti12"), gdjs.GameCode.GDConfetti12Objects1);
gdjs.copyArray(runtimeScene.getObjects("HauQua"), gdjs.GameCode.GDHauQuaObjects1);
gdjs.copyArray(runtimeScene.getObjects("NutA"), gdjs.GameCode.GDNutAObjects1);
/* Reuse gdjs.GameCode.GDNutBObjects1 */
{for(var i = 0, len = gdjs.GameCode.GDHauQuaObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("✓ Đúng! Bạn Bình đi học đều, đúng giờ." + gdjs.evtTools.string.newLine() + "Máy sai vì dữ liệu không đại diện đủ." + gdjs.evtTools.string.newLine() + "Sửa: thêm ảnh nhiều nhóm người vào dữ liệu.");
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
{gdjs.evtTools.sound.playSound(runtimeScene, "sounds\\ding.wav", false, 100, 1);
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti01Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti01Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti01Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti01Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti01Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti01Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti01Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti01Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti01Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti01Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti01Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti01Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti01Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti02Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti02Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti02Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti02Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti02Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti02Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti02Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti02Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti02Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti02Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti02Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti02Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti02Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti03Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti03Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti03Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti03Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti03Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti03Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti03Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti03Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti03Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti03Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti03Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti03Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti03Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti04Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti04Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti04Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti04Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti04Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti04Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti04Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti04Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti04Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti04Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti04Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti04Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti04Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti05Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti05Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti05Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti05Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti05Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti05Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti05Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti05Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti05Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti05Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti05Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti05Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti05Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti06Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti06Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti06Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti06Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti06Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti06Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti06Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti06Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti06Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti06Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti06Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti06Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti06Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti07Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti07Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti07Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti07Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti07Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti07Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti07Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti07Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti07Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti07Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti07Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti07Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti07Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti08Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti08Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti08Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti08Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti08Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti08Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti08Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti08Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti08Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti08Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti08Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti08Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti08Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti09Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti09Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti09Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti09Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti09Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti09Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti09Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti09Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti09Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti09Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti09Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti09Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti09Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti10Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti10Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti10Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti10Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti10Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti10Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti10Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti10Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti10Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti10Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti10Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti10Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti10Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti11Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti11Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti11Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti11Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti11Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti11Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti11Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti11Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti11Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti11Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti11Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti11Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti11Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti12Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti12Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti12Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti12Objects1[i].setPosition(200 + gdjs.random(880),150 + gdjs.random(40));
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti12Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti12Objects1[i].setOpacity(255);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti12Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti12Objects1[i].getBehavior("Tween").addObjectPositionYTween2("Fall", 480 + gdjs.random(160), runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti12Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti12Objects1[i].getBehavior("Tween").addObjectPositionXTween2("Drift", (gdjs.GameCode.GDConfetti12Objects1[i].getPointX("")) - 60 + gdjs.random(120), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 1.1, false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDConfetti12Objects1.length ;i < len;++i) {
    gdjs.GameCode.GDConfetti12Objects1[i].getBehavior("Tween").addObjectOpacityTween2("Fade", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 1.1, false);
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
gdjs.copyArray(runtimeScene.getObjects("Sao1Vang"), gdjs.GameCode.GDSao1VangObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sao1Xam"), gdjs.GameCode.GDSao1XamObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sao2Vang"), gdjs.GameCode.GDSao2VangObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sao2Xam"), gdjs.GameCode.GDSao2XamObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sao3Vang"), gdjs.GameCode.GDSao3VangObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sao3Xam"), gdjs.GameCode.GDSao3XamObjects1);
gdjs.copyArray(runtimeScene.getObjects("TinhHuong"), gdjs.GameCode.GDTinhHuongObjects1);
{for(var i = 0, len = gdjs.GameCode.GDTinhHuongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDTinhHuongObjects1[i].getBehavior("Text").setText("Xuất sắc! Bạn bắt đúng thiên vị" + gdjs.evtTools.string.newLine() + "của máy trong cả 6 vụ việc." + gdjs.evtTools.string.newLine() + "Điểm của bạn: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(2))) + "/60");
}
}
{for(var i = 0, len = gdjs.GameCode.GDSao1VangObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSao1VangObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDSao1XamObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSao1XamObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDSao2VangObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSao2VangObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDSao2XamObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSao2XamObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDSao3VangObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSao3VangObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDSao3XamObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSao3XamObjects1[i].hide();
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
gdjs.copyArray(runtimeScene.getObjects("Sao1Vang"), gdjs.GameCode.GDSao1VangObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sao1Xam"), gdjs.GameCode.GDSao1XamObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sao2Vang"), gdjs.GameCode.GDSao2VangObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sao2Xam"), gdjs.GameCode.GDSao2XamObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sao3Vang"), gdjs.GameCode.GDSao3VangObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sao3Xam"), gdjs.GameCode.GDSao3XamObjects1);
gdjs.copyArray(runtimeScene.getObjects("TinhHuong"), gdjs.GameCode.GDTinhHuongObjects1);
{for(var i = 0, len = gdjs.GameCode.GDTinhHuongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDTinhHuongObjects1[i].getBehavior("Text").setText("Khá! Bạn đã biết xem lại máy" + gdjs.evtTools.string.newLine() + "trước khi tin kết quả của nó." + gdjs.evtTools.string.newLine() + "Điểm của bạn: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(2))) + "/60");
}
}
{for(var i = 0, len = gdjs.GameCode.GDSao1VangObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSao1VangObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDSao1XamObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSao1XamObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDSao2VangObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSao2VangObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDSao2XamObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSao2XamObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDSao3VangObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSao3VangObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDSao3XamObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSao3XamObjects1[i].hide(false);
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
gdjs.copyArray(runtimeScene.getObjects("Sao1Vang"), gdjs.GameCode.GDSao1VangObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sao1Xam"), gdjs.GameCode.GDSao1XamObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sao2Vang"), gdjs.GameCode.GDSao2VangObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sao2Xam"), gdjs.GameCode.GDSao2XamObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sao3Vang"), gdjs.GameCode.GDSao3VangObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sao3Xam"), gdjs.GameCode.GDSao3XamObjects1);
gdjs.copyArray(runtimeScene.getObjects("TinhHuong"), gdjs.GameCode.GDTinhHuongObjects1);
{for(var i = 0, len = gdjs.GameCode.GDTinhHuongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDTinhHuongObjects1[i].getBehavior("Text").setText("Cần luyện thêm: đừng tin máy" + gdjs.evtTools.string.newLine() + "ngay khi nó quyết thay mình." + gdjs.evtTools.string.newLine() + "Điểm của bạn: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(2))) + "/60");
}
}
{for(var i = 0, len = gdjs.GameCode.GDSao1VangObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSao1VangObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDSao1XamObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSao1XamObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDSao2VangObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSao2VangObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDSao2XamObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSao2XamObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDSao3VangObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSao3VangObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDSao3XamObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSao3XamObjects1[i].hide(false);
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
gdjs.copyArray(runtimeScene.getObjects("Sao1Vang"), gdjs.GameCode.GDSao1VangObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sao1Xam"), gdjs.GameCode.GDSao1XamObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sao2Vang"), gdjs.GameCode.GDSao2VangObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sao2Xam"), gdjs.GameCode.GDSao2XamObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sao3Vang"), gdjs.GameCode.GDSao3VangObjects1);
gdjs.copyArray(runtimeScene.getObjects("Sao3Xam"), gdjs.GameCode.GDSao3XamObjects1);
gdjs.copyArray(runtimeScene.getObjects("TinhHuong"), gdjs.GameCode.GDTinhHuongObjects1);
{for(var i = 0, len = gdjs.GameCode.GDTinhHuongObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDTinhHuongObjects1[i].getBehavior("Text").setText("Nguy hiểm! Tin máy thiên vị" + gdjs.evtTools.string.newLine() + "là để người khác chịu thiệt oan." + gdjs.evtTools.string.newLine() + "Điểm của bạn: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(2))) + "/60");
}
}
{for(var i = 0, len = gdjs.GameCode.GDSao1VangObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSao1VangObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDSao1XamObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSao1XamObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDSao2VangObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSao2VangObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDSao2XamObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSao2XamObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.GameCode.GDSao3VangObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSao3VangObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameCode.GDSao3XamObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSao3XamObjects1[i].hide(false);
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
    gdjs.GameCode.GDHauQuaObjects1[i].getBehavior("Text").setText("Câu chốt: “AI không tự nhiên công bằng" + gdjs.evtTools.string.newLine() + "chỉ vì nó là máy tính — công bằng phải" + gdjs.evtTools.string.newLine() + "được đo, được kiểm tra, được giám sát.”");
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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(11917364);
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "sounds\\ding.wav", false, 100, 1);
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
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber() < 30);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(11918916);
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "sounds\\buzz.wav", false, 100, 1);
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

gdjs.GameCode.GDNenObjects1.length = 0;
gdjs.GameCode.GDNenObjects2.length = 0;
gdjs.GameCode.GDPanelObjects1.length = 0;
gdjs.GameCode.GDPanelObjects2.length = 0;
gdjs.GameCode.GDRobotObjects1.length = 0;
gdjs.GameCode.GDRobotObjects2.length = 0;
gdjs.GameCode.GDNhanRobotObjects1.length = 0;
gdjs.GameCode.GDNhanRobotObjects2.length = 0;
gdjs.GameCode.GDThanhBgObjects1.length = 0;
gdjs.GameCode.GDThanhBgObjects2.length = 0;
gdjs.GameCode.GDThanhXanhObjects1.length = 0;
gdjs.GameCode.GDThanhXanhObjects2.length = 0;
gdjs.GameCode.GDThanhVangObjects1.length = 0;
gdjs.GameCode.GDThanhVangObjects2.length = 0;
gdjs.GameCode.GDThanhDoObjects1.length = 0;
gdjs.GameCode.GDThanhDoObjects2.length = 0;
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
gdjs.GameCode.GDVongObjects1.length = 0;
gdjs.GameCode.GDVongObjects2.length = 0;
gdjs.GameCode.GDGhiChuObjects1.length = 0;
gdjs.GameCode.GDGhiChuObjects2.length = 0;
gdjs.GameCode.GDNutAObjects1.length = 0;
gdjs.GameCode.GDNutAObjects2.length = 0;
gdjs.GameCode.GDNutBObjects1.length = 0;
gdjs.GameCode.GDNutBObjects2.length = 0;
gdjs.GameCode.GDThe1Objects1.length = 0;
gdjs.GameCode.GDThe1Objects2.length = 0;
gdjs.GameCode.GDThe2Objects1.length = 0;
gdjs.GameCode.GDThe2Objects2.length = 0;
gdjs.GameCode.GDThe3Objects1.length = 0;
gdjs.GameCode.GDThe3Objects2.length = 0;
gdjs.GameCode.GDThe4Objects1.length = 0;
gdjs.GameCode.GDThe4Objects2.length = 0;
gdjs.GameCode.GDThe5Objects1.length = 0;
gdjs.GameCode.GDThe5Objects2.length = 0;
gdjs.GameCode.GDThe6Objects1.length = 0;
gdjs.GameCode.GDThe6Objects2.length = 0;
gdjs.GameCode.GDSao1VangObjects1.length = 0;
gdjs.GameCode.GDSao1VangObjects2.length = 0;
gdjs.GameCode.GDSao1XamObjects1.length = 0;
gdjs.GameCode.GDSao1XamObjects2.length = 0;
gdjs.GameCode.GDSao2VangObjects1.length = 0;
gdjs.GameCode.GDSao2VangObjects2.length = 0;
gdjs.GameCode.GDSao2XamObjects1.length = 0;
gdjs.GameCode.GDSao2XamObjects2.length = 0;
gdjs.GameCode.GDSao3VangObjects1.length = 0;
gdjs.GameCode.GDSao3VangObjects2.length = 0;
gdjs.GameCode.GDSao3XamObjects1.length = 0;
gdjs.GameCode.GDSao3XamObjects2.length = 0;
gdjs.GameCode.GDConfetti01Objects1.length = 0;
gdjs.GameCode.GDConfetti01Objects2.length = 0;
gdjs.GameCode.GDConfetti02Objects1.length = 0;
gdjs.GameCode.GDConfetti02Objects2.length = 0;
gdjs.GameCode.GDConfetti03Objects1.length = 0;
gdjs.GameCode.GDConfetti03Objects2.length = 0;
gdjs.GameCode.GDConfetti04Objects1.length = 0;
gdjs.GameCode.GDConfetti04Objects2.length = 0;
gdjs.GameCode.GDConfetti05Objects1.length = 0;
gdjs.GameCode.GDConfetti05Objects2.length = 0;
gdjs.GameCode.GDConfetti06Objects1.length = 0;
gdjs.GameCode.GDConfetti06Objects2.length = 0;
gdjs.GameCode.GDConfetti07Objects1.length = 0;
gdjs.GameCode.GDConfetti07Objects2.length = 0;
gdjs.GameCode.GDConfetti08Objects1.length = 0;
gdjs.GameCode.GDConfetti08Objects2.length = 0;
gdjs.GameCode.GDConfetti09Objects1.length = 0;
gdjs.GameCode.GDConfetti09Objects2.length = 0;
gdjs.GameCode.GDConfetti10Objects1.length = 0;
gdjs.GameCode.GDConfetti10Objects2.length = 0;
gdjs.GameCode.GDConfetti11Objects1.length = 0;
gdjs.GameCode.GDConfetti11Objects2.length = 0;
gdjs.GameCode.GDConfetti12Objects1.length = 0;
gdjs.GameCode.GDConfetti12Objects2.length = 0;

gdjs.GameCode.eventsList0(runtimeScene);
gdjs.GameCode.GDNenObjects1.length = 0;
gdjs.GameCode.GDNenObjects2.length = 0;
gdjs.GameCode.GDPanelObjects1.length = 0;
gdjs.GameCode.GDPanelObjects2.length = 0;
gdjs.GameCode.GDRobotObjects1.length = 0;
gdjs.GameCode.GDRobotObjects2.length = 0;
gdjs.GameCode.GDNhanRobotObjects1.length = 0;
gdjs.GameCode.GDNhanRobotObjects2.length = 0;
gdjs.GameCode.GDThanhBgObjects1.length = 0;
gdjs.GameCode.GDThanhBgObjects2.length = 0;
gdjs.GameCode.GDThanhXanhObjects1.length = 0;
gdjs.GameCode.GDThanhXanhObjects2.length = 0;
gdjs.GameCode.GDThanhVangObjects1.length = 0;
gdjs.GameCode.GDThanhVangObjects2.length = 0;
gdjs.GameCode.GDThanhDoObjects1.length = 0;
gdjs.GameCode.GDThanhDoObjects2.length = 0;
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
gdjs.GameCode.GDVongObjects1.length = 0;
gdjs.GameCode.GDVongObjects2.length = 0;
gdjs.GameCode.GDGhiChuObjects1.length = 0;
gdjs.GameCode.GDGhiChuObjects2.length = 0;
gdjs.GameCode.GDNutAObjects1.length = 0;
gdjs.GameCode.GDNutAObjects2.length = 0;
gdjs.GameCode.GDNutBObjects1.length = 0;
gdjs.GameCode.GDNutBObjects2.length = 0;
gdjs.GameCode.GDThe1Objects1.length = 0;
gdjs.GameCode.GDThe1Objects2.length = 0;
gdjs.GameCode.GDThe2Objects1.length = 0;
gdjs.GameCode.GDThe2Objects2.length = 0;
gdjs.GameCode.GDThe3Objects1.length = 0;
gdjs.GameCode.GDThe3Objects2.length = 0;
gdjs.GameCode.GDThe4Objects1.length = 0;
gdjs.GameCode.GDThe4Objects2.length = 0;
gdjs.GameCode.GDThe5Objects1.length = 0;
gdjs.GameCode.GDThe5Objects2.length = 0;
gdjs.GameCode.GDThe6Objects1.length = 0;
gdjs.GameCode.GDThe6Objects2.length = 0;
gdjs.GameCode.GDSao1VangObjects1.length = 0;
gdjs.GameCode.GDSao1VangObjects2.length = 0;
gdjs.GameCode.GDSao1XamObjects1.length = 0;
gdjs.GameCode.GDSao1XamObjects2.length = 0;
gdjs.GameCode.GDSao2VangObjects1.length = 0;
gdjs.GameCode.GDSao2VangObjects2.length = 0;
gdjs.GameCode.GDSao2XamObjects1.length = 0;
gdjs.GameCode.GDSao2XamObjects2.length = 0;
gdjs.GameCode.GDSao3VangObjects1.length = 0;
gdjs.GameCode.GDSao3VangObjects2.length = 0;
gdjs.GameCode.GDSao3XamObjects1.length = 0;
gdjs.GameCode.GDSao3XamObjects2.length = 0;
gdjs.GameCode.GDConfetti01Objects1.length = 0;
gdjs.GameCode.GDConfetti01Objects2.length = 0;
gdjs.GameCode.GDConfetti02Objects1.length = 0;
gdjs.GameCode.GDConfetti02Objects2.length = 0;
gdjs.GameCode.GDConfetti03Objects1.length = 0;
gdjs.GameCode.GDConfetti03Objects2.length = 0;
gdjs.GameCode.GDConfetti04Objects1.length = 0;
gdjs.GameCode.GDConfetti04Objects2.length = 0;
gdjs.GameCode.GDConfetti05Objects1.length = 0;
gdjs.GameCode.GDConfetti05Objects2.length = 0;
gdjs.GameCode.GDConfetti06Objects1.length = 0;
gdjs.GameCode.GDConfetti06Objects2.length = 0;
gdjs.GameCode.GDConfetti07Objects1.length = 0;
gdjs.GameCode.GDConfetti07Objects2.length = 0;
gdjs.GameCode.GDConfetti08Objects1.length = 0;
gdjs.GameCode.GDConfetti08Objects2.length = 0;
gdjs.GameCode.GDConfetti09Objects1.length = 0;
gdjs.GameCode.GDConfetti09Objects2.length = 0;
gdjs.GameCode.GDConfetti10Objects1.length = 0;
gdjs.GameCode.GDConfetti10Objects2.length = 0;
gdjs.GameCode.GDConfetti11Objects1.length = 0;
gdjs.GameCode.GDConfetti11Objects2.length = 0;
gdjs.GameCode.GDConfetti12Objects1.length = 0;
gdjs.GameCode.GDConfetti12Objects2.length = 0;


return;

}

gdjs['GameCode'] = gdjs.GameCode;
