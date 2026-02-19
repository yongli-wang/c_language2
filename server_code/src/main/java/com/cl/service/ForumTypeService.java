package com.cl.service;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.service.IService;
import com.cl.utils.PageUtils;
import com.cl.entity.ForumTypeEntity;
import java.util.List;
import java.util.Map;
import org.apache.ibatis.annotations.Param;
import com.cl.entity.view.ForumTypeView;


/**
 * 论坛类型
 *
 * @author 
 * @email 
 * @date 2026-01-23 17:50:33
 */
public interface ForumTypeService extends IService<ForumTypeEntity> {

    PageUtils queryPage(Map<String, Object> params);
    
   	List<ForumTypeView> selectListView(QueryWrapper<ForumTypeEntity> wrapper);
   	
   	ForumTypeView selectView(@Param("ew") QueryWrapper<ForumTypeEntity> wrapper);
   	
   	PageUtils queryPage(Map<String, Object> params,QueryWrapper<ForumTypeEntity> wrapper);
   	

}

