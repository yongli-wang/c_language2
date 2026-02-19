package com.cl.service;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.service.IService;
import com.cl.utils.PageUtils;
import com.cl.entity.YouzhiziyuanEntity;
import java.util.List;
import java.util.Map;
import org.apache.ibatis.annotations.Param;
import com.cl.entity.view.YouzhiziyuanView;


/**
 * 优质资源
 *
 * @author 
 * @email 
 * @date 2026-01-23 17:50:33
 */
public interface YouzhiziyuanService extends IService<YouzhiziyuanEntity> {

    PageUtils queryPage(Map<String, Object> params);
    
   	List<YouzhiziyuanView> selectListView(QueryWrapper<YouzhiziyuanEntity> wrapper);
   	
   	YouzhiziyuanView selectView(@Param("ew") QueryWrapper<YouzhiziyuanEntity> wrapper);
   	
   	PageUtils queryPage(Map<String, Object> params,QueryWrapper<YouzhiziyuanEntity> wrapper);
   	

}

