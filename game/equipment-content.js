export const newEquipment={
  darkIron:{name:'Hắc Thiết Kiếm',slot:'weapon',stat:'Công kích',power:9,quality:'Tinh phẩm',value:14,
    level:2,strikeRecovery:-.08,source:'Mua từ Thợ rèn Đào',
    description:'Lưỡi dày của Đào dồn lực vào mỗi đòn. Kiếm kích thu thế chậm hơn tối đa 80 ms ở bãi trúc.'},
  bambooBoots:{name:'Thanh Trúc Ngoa',slot:'boots',stat:'Bước chân',power:12,quality:'Tinh phẩm',value:12,
    source:'Chế tác tại Lò rèn từ chiến lợi phẩm bãi tuần rừng',
    description:'Đế mềm bám đất. Cộng 12 đơn vị/giây khi bước hoặc chạy tự do trong bãi trúc.'},
  trailRobe:{name:'Thanh Y',slot:'armor',stat:'Sinh mệnh tối đa',power:4,quality:'Phàm phẩm',value:7,
    source:'Mua từ Thương nhân Lâm',description:'Lớp vải lót dày nâng giới hạn sinh mệnh. Lữ khách có thể dưỡng thương ở làng để lấp đầy phần tăng.'},
  calmJade:{name:'Tĩnh Vân Ngọc',slot:'artifact',stat:'Thời gian Hộ Thể',power:.25,quality:'Linh phẩm',value:19,
    realm:'qi',source:'Người giữ đèn ở Khu tu luyện · sau khi nhập Luyện Khí và ổn định Nhịp Tĩnh Vân',
    description:'Miếng ngọc giữ lại nhịp điều tức bên cầu. Hộ Thể ở bãi trúc kéo dài thêm 0,25 giây.'}
};

export const equipmentOffers={
  darkIron:{site:'forge',stone:14,action:'Mua',label:'Mua Hắc Thiết Kiếm'},
  bambooBoots:{site:'forge',stone:7,materials:{fang:1,wood:1},action:'Chế tác',label:'Chế tác Thanh Trúc Ngoa'},
  trailRobe:{site:'market',stone:7,action:'Mua',label:'Mua Thanh Y'},
  calmJade:{site:'shrine',stone:0,action:'Nhận',label:'Nhận Tĩnh Vân Ngọc',requiresInsight:true}
};
