package com.cl.dao;

import com.cl.entity.PopupRemindEntity;
import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import java.util.List;
import java.util.Map;
import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;

import org.apache.ibatis.annotations.Param;
import com.cl.entity.view.PopupRemindView;


/**
 * 弹窗提醒
 * 
 * @author 
 * @email 
 * @date 2026-01-23 17:50:33
 */
public interface PopupRemindDao extends BaseMapper<PopupRemindEntity> {
	
	List<PopupRemindView> selectListView(@Param("ew") QueryWrapper<PopupRemindEntity> wrapper);

	List<PopupRemindView> selectListView(@Param("page")Page page,@Param("ew") QueryWrapper<PopupRemindEntity> wrapper);
	
	PopupRemindView selectView(@Param("ew") QueryWrapper<PopupRemindEntity> wrapper);


}
