package com.cl.service;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.service.IService;
import com.cl.utils.PageUtils;
import com.cl.entity.SensitiveWordEntity;
import java.util.List;
import java.util.Map;
import org.apache.ibatis.annotations.Param;
import com.cl.entity.view.SensitiveWordView;


/**
 * 敏感词
 *
 * @author 
 * @email 
 * @date 2026-01-23 17:50:33
 */
public interface SensitiveWordService extends IService<SensitiveWordEntity> {

    PageUtils queryPage(Map<String, Object> params);
    
   	List<SensitiveWordView> selectListView(QueryWrapper<SensitiveWordEntity> wrapper);
   	
   	SensitiveWordView selectView(@Param("ew") QueryWrapper<SensitiveWordEntity> wrapper);
   	
   	PageUtils queryPage(Map<String, Object> params,QueryWrapper<SensitiveWordEntity> wrapper);
   	

}

