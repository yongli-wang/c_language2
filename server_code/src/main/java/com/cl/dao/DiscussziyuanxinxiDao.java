package com.cl.dao;

import com.cl.entity.DiscussziyuanxinxiEntity;
import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import java.util.List;
import java.util.Map;
import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;

import org.apache.ibatis.annotations.Param;
import com.cl.entity.view.DiscussziyuanxinxiView;


/**
 * 资源信息评论表
 * 
 * @author 
 * @email 
 * @date 2026-01-23 17:50:33
 */
public interface DiscussziyuanxinxiDao extends BaseMapper<DiscussziyuanxinxiEntity> {
	
	List<DiscussziyuanxinxiView> selectListView(@Param("ew") QueryWrapper<DiscussziyuanxinxiEntity> wrapper);

	List<DiscussziyuanxinxiView> selectListView(@Param("page")Page page,@Param("ew") QueryWrapper<DiscussziyuanxinxiEntity> wrapper);
	
	DiscussziyuanxinxiView selectView(@Param("ew") QueryWrapper<DiscussziyuanxinxiEntity> wrapper);


}
