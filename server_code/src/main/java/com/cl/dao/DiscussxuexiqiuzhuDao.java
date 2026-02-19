package com.cl.dao;

import com.cl.entity.DiscussxuexiqiuzhuEntity;
import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import java.util.List;
import java.util.Map;
import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;

import org.apache.ibatis.annotations.Param;
import com.cl.entity.view.DiscussxuexiqiuzhuView;


/**
 * 学习求助评论表
 * 
 * @author 
 * @email 
 * @date 2026-01-23 17:50:33
 */
public interface DiscussxuexiqiuzhuDao extends BaseMapper<DiscussxuexiqiuzhuEntity> {
	
	List<DiscussxuexiqiuzhuView> selectListView(@Param("ew") QueryWrapper<DiscussxuexiqiuzhuEntity> wrapper);

	List<DiscussxuexiqiuzhuView> selectListView(@Param("page")Page page,@Param("ew") QueryWrapper<DiscussxuexiqiuzhuEntity> wrapper);
	
	DiscussxuexiqiuzhuView selectView(@Param("ew") QueryWrapper<DiscussxuexiqiuzhuEntity> wrapper);


}
