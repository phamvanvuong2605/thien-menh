// Ba trạng thái thử nghiệm. Chúng đứng thay cho quãng tu luyện dài, không phải hệ tiến triển thật.
// ripple: độ nặng bước chân trên nước; steady: sức đứng trước uy áp; sight: tốc độ thời gian khi đọc được đòn.
export const STATES=Object.freeze([
  Object.freeze({id:'pham',name:'Phàm Nhân',outfit:'traveler',hp:1,walk:118,run:215,ripple:1,steady:.35,sight:1,
    dash:{far:120,time:.30,safe:.15,rest:.26,cost:38},guard:.085,hold:false,sword:1,stamina:100}),
  Object.freeze({id:'khi',name:'Luyện Khí',outfit:'cultivator',hp:3,walk:135,run:262,ripple:.5,steady:.78,sight:.72,
    dash:{far:190,time:.25,safe:.20,rest:.10,cost:27},guard:.14,hold:true,sword:3,stamina:110}),
  Object.freeze({id:'man',name:'Luyện Khí · Viên mãn',outfit:'swordrobe',hp:5,walk:150,run:300,ripple:.18,steady:1.4,sight:.5,
    dash:{far:235,time:.24,safe:.23,rest:.04,cost:20},guard:.18,hold:true,sword:5,stamina:130})
]);

export const FACTS=Object.freeze({
  motchan:'Nó chỉ đứng một chân.',
  vu:'Nó mổ những sợi đen dưới nước, trước khi nước xuống thôn.',
  den:'Nước động, một sợi đen hoảng chạy theo suối. Dưới thôn tắt một ngọn đèn.',
  khongroi:'Nó không đuổi theo.',
  bongtruoc:'Bóng dưới nước động trước. Hình động sau.',
  quaydau:'Nó đã quay đầu nhìn.',
  dungyen:'Lúc cả đầm lặng đi, người đứng yên không bị mổ.',
  dochan:'Nó đặt chân thứ hai xuống.',
  dungcung:'Nó để có người đứng cạnh.'
});

export const VOWS=Object.freeze({
  thay:'Ta sẽ nhìn rõ nó ra đòn.',
  dung:'Ta sẽ đứng được trước mặt nó.',
  chan:'Ta sẽ khiến nó đặt chân kia xuống.',
  cung:'Ta sẽ đứng cạnh nó mà không làm đục nước.'
});

export const STONE=Object.freeze([
  'Đừng nhìn nó. Nhìn nước.',
  'Bước mạnh thì nước đục. Nước đục thì mù.',
  'Nó chưa từng rời chỗ ấy. Bao giờ cũng lui được.',
  'Dưới chân nó là một khe đá. Có thứ đen rỉ lên từ đó.',
  'Khi mọi thứ lặng đi, hãy lặng theo.'
]);
