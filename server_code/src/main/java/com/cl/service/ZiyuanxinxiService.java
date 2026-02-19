package com.cl.service;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.service.IService;
import com.cl.utils.PageUtils;
import com.cl.entity.ZiyuanxinxiEntity;
import java.util.List;
import java.util.Map;
import org.apache.ibatis.annotations.Param;
import com.cl.entity.view.ZiyuanxinxiView;


/**
 * 资源信息
 *
 * @author 
 * @email 
 * @date 2026-01-23 17:50:32
 */
public interface ZiyuanxinxiService extends IService<ZiyuanxinxiEntity> {

    PageUtils queryPage(Map<String, Object> params);
    
   	List<ZiyuanxinxiView> selectListView(QueryWrapper<ZiyuanxinxiEntity> wrapper);
   	
   	ZiyuanxinxiView selectView(@Param("ew") QueryWrapper<ZiyuanxinxiEntity> wrapper);
   	
   	PageUtils queryPage(Map<String, Object> params,QueryWrapper<ZiyuanxinxiEntity> wrapper);
   	

    List<Map<String, Object>> selectValue(Map<String, Object> params,QueryWrapper<ZiyuanxinxiEntity> wrapper);

    List<Map<String, Object>> selectTimeStatValue(Map<String, Object> params,QueryWrapper<ZiyuanxinxiEntity> wrapper);

    List<Map<String, Object>> selectGroup(Map<String, Object> params,QueryWrapper<ZiyuanxinxiEntity> wrapper);



}

