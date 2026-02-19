package com.cl.service;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.service.IService;
import com.cl.utils.PageUtils;
import com.cl.entity.DiscussxuexiqiuzhuEntity;
import java.util.List;
import java.util.Map;
import org.apache.ibatis.annotations.Param;
import com.cl.entity.view.DiscussxuexiqiuzhuView;


/**
 * 学习求助评论表
 *
 * @author 
 * @email 
 * @date 2026-01-23 17:50:33
 */
public interface DiscussxuexiqiuzhuService extends IService<DiscussxuexiqiuzhuEntity> {

    PageUtils queryPage(Map<String, Object> params);
    
   	List<DiscussxuexiqiuzhuView> selectListView(QueryWrapper<DiscussxuexiqiuzhuEntity> wrapper);
   	
   	DiscussxuexiqiuzhuView selectView(@Param("ew") QueryWrapper<DiscussxuexiqiuzhuEntity> wrapper);
   	
   	PageUtils queryPage(Map<String, Object> params,QueryWrapper<DiscussxuexiqiuzhuEntity> wrapper);
   	

}

