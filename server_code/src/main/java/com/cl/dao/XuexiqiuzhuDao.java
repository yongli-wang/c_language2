package com.cl.dao;

import com.cl.entity.XuexiqiuzhuEntity;
import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import java.util.List;
import java.util.Map;
import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;

import org.apache.ibatis.annotations.Param;
import com.cl.entity.view.XuexiqiuzhuView;


/**
 * 学习求助
 * 
 * @author 
 * @email 
 * @date 2026-01-23 17:50:33
 */
public interface XuexiqiuzhuDao extends BaseMapper<XuexiqiuzhuEntity> {
	
	List<XuexiqiuzhuView> selectListView(@Param("ew") QueryWrapper<XuexiqiuzhuEntity> wrapper);

	List<XuexiqiuzhuView> selectListView(@Param("page")Page page,@Param("ew") QueryWrapper<XuexiqiuzhuEntity> wrapper);
	
	XuexiqiuzhuView selectView(@Param("ew") QueryWrapper<XuexiqiuzhuEntity> wrapper);


}
